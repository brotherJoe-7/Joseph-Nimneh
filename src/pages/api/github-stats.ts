import type { NextApiRequest, NextApiResponse } from 'next';

export interface RecentPush {
  id: string;
  repoName: string;
  isPrivate: boolean;
  url: string | null;
  language: string | null;
  languageColor: string | null;
  message: string;
  pushedAt: string;
  branch: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { username } = req.query;

  if (!username || typeof username !== 'string') {
    return res.status(400).json({ message: 'Username is required' });
  }

  // Fresh near-real-time updates (60s CDN cache + background revalidation)
  res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');

  const token = process.env.GITHUB_PAT;

  try {
    // ── Strategy 1: GraphQL with PAT (full public + private repos, commits & live pushes) ──
    if (token) {
      const gqlQuery = {
        query: `
          query($username: String!) {
            viewer {
              login
              repositories(
                first: 12
                ownerAffiliations: OWNER
                isFork: false
                orderBy: { field: PUSHED_AT, direction: DESC }
              ) {
                totalCount
                nodes {
                  id
                  name
                  isPrivate
                  url
                  pushedAt
                  primaryLanguage {
                    name
                    color
                  }
                  defaultBranchRef {
                    name
                    target {
                      ... on Commit {
                        messageHeadline
                        committedDate
                      }
                    }
                  }
                }
              }
              contributionsCollection {
                totalCommitContributions
                restrictedContributionsCount
                totalPullRequestContributions
                contributionCalendar {
                  totalContributions
                  weeks {
                    contributionDays {
                      contributionCount
                      date
                      color
                    }
                  }
                }
              }
            }
            user(login: $username) {
              login
              repositories(ownerAffiliations: OWNER, isFork: false) {
                totalCount
              }
              contributionsCollection {
                totalCommitContributions
                restrictedContributionsCount
                contributionCalendar {
                  totalContributions
                  weeks {
                    contributionDays {
                      contributionCount
                      date
                      color
                    }
                  }
                }
              }
            }
          }
        `,
        variables: { username },
      };

      const gqlRes = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify(gqlQuery),
      });

      if (gqlRes.ok) {
        const gqlData = await gqlRes.json();
        const viewer = gqlData?.data?.viewer;
        const user = gqlData?.data?.user;
        const isViewerTarget =
          viewer && viewer.login?.toLowerCase() === username.toLowerCase();

        const target = isViewerTarget ? viewer : user;

        if (target) {
          const col = target.contributionsCollection;
          const calendar = col?.contributionCalendar;
          const totalRepos = target.repositories?.totalCount || 0;

          // Build privacy-safe recent pushes across both public & private repos
          const rawNodes = isViewerTarget ? viewer.repositories?.nodes || [] : [];
          const recentPushes: RecentPush[] = rawNodes
            .filter((r: any) => Boolean(r?.pushedAt))
            .slice(0, 6)
            .map((repo: any) => {
              const isPrivate = Boolean(repo.isPrivate);
              const branch = repo.defaultBranchRef?.name || 'main';
              const headline =
                repo.defaultBranchRef?.target?.messageHeadline || 'Pushed latest updates';
              const pushedAt =
                repo.defaultBranchRef?.target?.committedDate || repo.pushedAt;

              return {
                id: repo.id,
                repoName: isPrivate ? 'Private Repository' : repo.name,
                isPrivate,
                url: isPrivate ? null : repo.url,
                language: repo.primaryLanguage?.name || null,
                languageColor: repo.primaryLanguage?.color || null,
                message: isPrivate
                  ? 'Pushed commits to a private repository'
                  : headline,
                pushedAt,
                branch,
              };
            });

          return res.status(200).json({
            totalCommits:
              (col?.totalCommitContributions || 0) +
              (col?.restrictedContributionsCount || 0),
            totalRepos,
            calendar: calendar?.weeks || [],
            calendarTotal: calendar?.totalContributions || 0,
            recentPushes,
            includesPrivate: isViewerTarget,
            source: 'graphql',
          });
        }
      }
    }

    // ── Strategy 2: Public REST fallback (no PAT configured) ──
    const [userRes, searchRes, eventsRes] = await Promise.all([
      fetch(`https://api.github.com/users/${username}`, {
        headers: { 'Accept': 'application/vnd.github.v3+json' },
      }),
      fetch(
        `https://api.github.com/search/commits?q=author:${username}&per_page=1`,
        { headers: { 'Accept': 'application/vnd.github.cloak-preview+json' } }
      ),
      fetch(`https://api.github.com/users/${username}/events/public?per_page=20`, {
        headers: { 'Accept': 'application/vnd.github.v3+json' },
      }),
    ]);

    let totalCommits = 0;
    let totalRepos = 0;
    let recentPushes: RecentPush[] = [];

    if (userRes.ok) {
      const u = await userRes.json();
      totalRepos = (u.public_repos || 0) + (u.total_private_repos || 0);
    }
    if (searchRes.ok) {
      const s = await searchRes.json();
      totalCommits = s.total_count || 0;
    }
    if (eventsRes.ok) {
      const events = await eventsRes.json();
      if (Array.isArray(events)) {
        recentPushes = events
          .filter((ev: any) => ev.type === 'PushEvent')
          .slice(0, 6)
          .map((ev: any) => {
            const fullName: string = ev.repo?.name || '';
            const shortName = fullName.includes('/') ? fullName.split('/')[1] : fullName;
            const firstCommit = ev.payload?.commits?.[0]?.message?.split('\n')[0];
            return {
              id: ev.id,
              repoName: shortName || 'Repository',
              isPrivate: false,
              url: fullName ? `https://github.com/${fullName}` : null,
              language: null,
              languageColor: null,
              message: firstCommit || 'Pushed latest commits',
              pushedAt: ev.created_at,
              branch: (ev.payload?.ref || 'refs/heads/main').replace('refs/heads/', ''),
            };
          });
      }
    }

    return res.status(200).json({
      totalCommits,
      totalRepos,
      calendar: [],
      calendarTotal: 0,
      recentPushes,
      includesPrivate: false,
      source: 'rest',
    });
  } catch (error) {
    console.error('GitHub Stats API Error:', error);
    return res.status(500).json({
      message: 'Internal Server Error',
      totalCommits: 0,
      totalRepos: 0,
      calendar: [],
      calendarTotal: 0,
      recentPushes: [],
      includesPrivate: false,
    });
  }
}
