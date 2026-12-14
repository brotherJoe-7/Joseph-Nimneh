import React from 'react';
import { motion } from 'framer-motion';
import { Github, GitCommit, Star, GitPullRequest, Lock, ExternalLink, Activity } from 'lucide-react';
import type { RecentPush } from '@/pages/api/github-stats';

interface ContributionDay {
  contributionCount: number;
  date: string;
  color: string;
}

interface ContributionWeek {
  contributionDays: ContributionDay[];
}

interface GitHubStatsProps {
  username: string;
}

function colorToClass(color: string): string {
  const map: Record<string, string> = {
    '#ebedf0': 'bg-slate-200 dark:bg-slate-800',
    '#9be9a8': 'bg-indigo-200 dark:bg-indigo-950',
    '#40c463': 'bg-indigo-400 dark:bg-indigo-700',
    '#30a14e': 'bg-indigo-500 dark:bg-indigo-500',
    '#216e39': 'bg-indigo-700 dark:bg-indigo-400',
  };
  if (!color || color === '#ebedf0') return map['#ebedf0'];
  return map[color] ?? 'bg-indigo-500 dark:bg-indigo-500';
}

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  return `${months}mo ago`;
}

export default function GitHubStats({ username }: GitHubStatsProps) {
  const [data, setData] = React.useState<{
    totalCommits: number;
    totalRepos: number;
    calendar: ContributionWeek[];
    calendarTotal: number;
    recentPushes?: RecentPush[];
    includesPrivate?: boolean;
    source: string;
  } | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    fetch(`/api/github-stats?username=${username}`)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d) => setData(d))
      .catch(() => setData(null))
      .finally(() => setLoading(false));
  }, [username]);

  const stats = [
    {
      label: 'Total Commits',
      value: loading ? '…' : data ? `${data.totalCommits}+` : '—',
      icon: <GitCommit size={18} className="text-indigo-500" />,
    },
    {
      label: 'Repositories',
      value: loading ? '…' : data ? `${data.totalRepos}` : '—',
      icon: <Github size={18} className="text-indigo-500" />,
    },
    {
      label: 'Visibility',
      value: data?.includesPrivate ? 'Public + Private' : 'Public Live',
      icon: <Star size={18} className="text-indigo-500" />,
    },
    {
      label: 'Code Quality',
      value: 'A+',
      icon: <GitPullRequest size={18} className="text-indigo-500" />,
    },
  ];

  const hasCalendar = data && data.calendar && data.calendar.length > 0;
  const recentPushes = data?.recentPushes || [];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-8 sm:p-10 shadow-sm transition-colors duration-500">

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 pb-8 border-b border-slate-100 dark:border-slate-800 gap-4">
        <div>
          <h3 className="text-2xl font-black text-slate-900 dark:text-white flex items-center gap-3">
            <Github size={28} className="text-slate-900 dark:text-white" />
            GitHub Activity
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400 text-[10px] font-black uppercase tracking-widest">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
          </h3>
          <p className="text-slate-500 dark:text-slate-400 mt-2 font-medium">
            {data?.calendarTotal
              ? `${data.calendarTotal.toLocaleString()} contributions in the last year${data.includesPrivate ? ' (including private repositories)' : ''}`
              : 'Consistent code commits and open-source contributions.'}
          </p>
        </div>
        <a
          href={`https://github.com/${username}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-6 py-3 bg-slate-900 dark:bg-indigo-600 text-white rounded-full text-sm font-black uppercase tracking-widest hover:bg-indigo-600 dark:hover:bg-indigo-700 transition-all shadow-md whitespace-nowrap"
        >
          View Profile
        </a>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col gap-2"
          >
            <div className="flex items-center gap-2 text-slate-500 dark:text-slate-400 text-xs font-black uppercase tracking-widest">
              {stat.icon} {stat.label}
            </div>
            <div
              className={`text-2xl sm:text-3xl font-black tracking-tight ${
                loading && i < 2
                  ? 'animate-pulse text-slate-300 dark:text-slate-700'
                  : 'text-slate-900 dark:text-white'
              }`}
            >
              {stat.value}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Contribution Calendar */}
      <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
        {loading && (
          <div className="h-24 animate-pulse bg-slate-100 dark:bg-slate-800 rounded-xl" />
        )}

        {!loading && hasCalendar && (
          <div className="overflow-x-auto pb-2">
            <div className="flex min-w-max items-end">
              <div className="flex flex-col gap-[3px] text-[10px] text-slate-400 dark:text-slate-500 pr-2 mb-[2px]">
                <div className="h-3" />
                <div className="h-3 leading-3">Mon</div>
                <div className="h-3" />
                <div className="h-3 leading-3">Wed</div>
                <div className="h-3" />
                <div className="h-3 leading-3">Fri</div>
                <div className="h-3" />
              </div>

              <div className="flex flex-col">
                <div className="flex text-[10px] text-slate-400 dark:text-slate-500 mb-1 h-3 relative">
                  {data!.calendar.map((week, wi) => {
                    const firstDay = week.contributionDays[0];
                    if (!firstDay) return <div key={wi} className="w-[15px] shrink-0" />;
                    const d = new Date(firstDay.date);
                    if (
                      d.getDate() <= 7 &&
                      (wi === 0 ||
                        d.getMonth() !==
                          new Date(data!.calendar[wi - 1].contributionDays[0]?.date).getMonth())
                    ) {
                      return (
                        <div key={wi} className="w-[15px] shrink-0 relative">
                          <span className="absolute z-10 pr-1 bg-white dark:bg-slate-900">
                            {d.toLocaleString('default', { month: 'short' })}
                          </span>
                        </div>
                      );
                    }
                    return <div key={wi} className="w-[15px] shrink-0" />;
                  })}
                </div>

                <div className="flex gap-[3px]">
                  {data!.calendar.map((week, wi) => (
                    <div key={wi} className="flex flex-col gap-[3px] w-3">
                      {wi === 0 && week.contributionDays.length < 7 && (
                        <div style={{ height: `${(7 - week.contributionDays.length) * 15 - 3}px` }} />
                      )}
                      {week.contributionDays.map((day) => (
                        <div
                          key={day.date}
                          title={`${day.date}: ${day.contributionCount} contribution${
                            day.contributionCount !== 1 ? 's' : ''
                          }`}
                          className={`w-3 h-3 rounded-sm transition-opacity hover:opacity-70 ${colorToClass(
                            day.color
                          )}`}
                        />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mt-3 justify-end text-[10px] text-slate-400 dark:text-slate-500">
              <span>Less</span>
              {['#ebedf0', '#9be9a8', '#40c463', '#30a14e', '#216e39'].map((c) => (
                <div key={c} className={`w-3 h-3 rounded-sm ${colorToClass(c)}`} />
              ))}
              <span>More</span>
            </div>
          </div>
        )}
        {!loading && !hasCalendar && (
          <img
            src={`https://ghchart.rshah.org/4f46e5/${username}`}
            alt={`${username}'s GitHub contributions`}
            className="w-full opacity-90 hover:opacity-100 transition-opacity"
          />
        )}
      </div>

      {/* Live Recent Pushes Feed (Public + Privacy-Safe Private) */}
      {!loading && recentPushes.length > 0 && (
        <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-5">
            <h4 className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400 flex items-center gap-2">
              <Activity size={15} className="text-indigo-500" />
              Recent Push Activity
            </h4>
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
              {data?.includesPrivate ? 'Public & Private (Masked)' : 'Public Repositories'}
            </span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentPushes.map((push) => (
              <div
                key={push.id}
                className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 hover:border-indigo-200 dark:hover:border-indigo-800/70 transition-all flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    {push.url ? (
                      <a
                        href={push.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-sm text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 truncate inline-flex items-center gap-1.5"
                      >
                        <span className="truncate">{push.repoName}</span>
                        <ExternalLink size={12} className="shrink-0 opacity-60" />
                      </a>
                    ) : (
                      <span className="font-bold text-sm text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5">
                        <Lock size={12} className="text-indigo-500 shrink-0" />
                        {push.repoName}
                      </span>
                    )}
                    <span className="text-[10px] font-bold text-slate-400 whitespace-nowrap">
                      {formatRelativeTime(push.pushedAt)}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 font-medium leading-relaxed">
                    {push.message}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 pt-2 border-t border-slate-200/60 dark:border-slate-700/60">
                  <span className="inline-flex items-center gap-1.5">
                    {push.language && (
                      <>
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: push.languageColor || '#6366f1' }}
                        />
                        <span>{push.language}</span>
                      </>
                    )}
                    {!push.language && <span>{push.branch}</span>}
                  </span>
                  <span className="uppercase tracking-wider">
                    {push.isPrivate ? 'Private' : 'Public'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
