import React, { useEffect, useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Lock, LogOut, PlusCircle, Trash2, CheckCircle2, XCircle,
  FileText, MessageSquare, ExternalLink, ShieldCheck, AlertCircle
} from 'lucide-react';

interface AdminPost {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  readTime?: string;
  publishedAt?: string;
  tag?: string;
}

interface AdminComment {
  _id: string;
  name: string;
  email?: string;
  comment: string;
  approved?: boolean;
  _createdAt: string;
  postTitle?: string;
}

export default function AdminDashboard() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<'posts' | 'comments'>('posts');
  const [posts, setPosts] = useState<AdminPost[]>([]);
  const [comments, setComments] = useState<AdminComment[]>([]);
  const [hasWriteToken, setHasWriteToken] = useState(true);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Composer state
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [readTime, setReadTime] = useState('5 min read');
  const [excerpt, setExcerpt] = useState('');
  const [body, setBody] = useState('');
  const [publishing, setPublishing] = useState(false);

  const checkSession = async () => {
    setChecking(true);
    try {
      const res = await fetch('/api/admin/auth');
      const data = await res.json();
      setAuthenticated(Boolean(data.authenticated));
      setConfigured(Boolean(data.configured));
    } catch {
      setAuthenticated(false);
    } finally {
      setChecking(false);
    }
  };

  const loadData = async () => {
    try {
      const [postsRes, commentsRes] = await Promise.all([
        fetch('/api/admin/posts'),
        fetch('/api/admin/comments'),
      ]);
      if (postsRes.ok) {
        const p = await postsRes.json();
        setPosts(p.posts || []);
        setHasWriteToken(Boolean(p.hasWriteToken));
      }
      if (commentsRes.ok) {
        const c = await commentsRes.json();
        setComments(c.comments || []);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    checkSession();
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadData();
    }
  }, [authenticated]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoggingIn(true);
    setAuthError('');
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setAuthError(data.message || 'Sign in failed.');
      } else {
        setPassword('');
        setAuthenticated(true);
        const nextPath = typeof router.query.next === 'string' ? router.query.next : null;
        if (nextPath && nextPath.startsWith('/studio')) {
          router.push(nextPath);
        }
      }
    } catch {
      setAuthError('Network error while signing in.');
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' });
    setAuthenticated(false);
    setPosts([]);
    setComments([]);
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishing(true);
    setStatusMsg(null);
    try {
      const res = await fetch('/api/admin/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, slug, excerpt, readTime, body }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatusMsg({ type: 'err', text: data.message || 'Failed to publish post.' });
      } else {
        setStatusMsg({ type: 'ok', text: 'Post published to Sanity successfully!' });
        setTitle('');
        setSlug('');
        setExcerpt('');
        setBody('');
        await loadData();
      }
    } catch {
      setStatusMsg({ type: 'err', text: 'Network error publishing post.' });
    } finally {
      setPublishing(false);
    }
  };

  const handleDeletePost = async (id: string) => {
    if (!confirm('Delete this post permanently from Sanity?')) return;
    const res = await fetch(`/api/admin/posts?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      setStatusMsg({ type: 'ok', text: 'Post deleted.' });
      await loadData();
    } else {
      const d = await res.json().catch(() => ({}));
      setStatusMsg({ type: 'err', text: d.message || 'Delete failed.' });
    }
  };

  const handleToggleComment = async (id: string, approved: boolean) => {
    const res = await fetch('/api/admin/comments', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, approved }),
    });
    if (res.ok) {
      await loadData();
    }
  };

  const handleDeleteComment = async (id: string) => {
    if (!confirm('Delete this comment?')) return;
    const res = await fetch(`/api/admin/comments?id=${encodeURIComponent(id)}`, { method: 'DELETE' });
    if (res.ok) {
      await loadData();
    }
  };

  return (
    <>
      <Head>
        <title>Admin Dashboard | Joseph Nimneh</title>
        <meta name="robots" content="noindex, nofollow" />
      </Head>

      <div className="min-h-screen bg-slate-50 dark:bg-slate-950 py-16 px-4 sm:px-6 transition-colors">
        {checking ? (
          <div className="max-w-md mx-auto mt-24 text-center text-slate-400 font-bold text-sm uppercase tracking-widest">
            Verifying session…
          </div>
        ) : !authenticated ? (
          <div className="max-w-md mx-auto mt-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-8 sm:p-10 shadow-xl">
            <div className="w-14 h-14 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Lock size={26} />
            </div>
            <h1 className="text-2xl font-black text-center text-slate-900 dark:text-white tracking-tight mb-2">
              Admin Access
            </h1>
            <p className="text-slate-500 dark:text-slate-400 text-sm text-center font-medium mb-8">
              Restricted portal for managing blog posts, comments, and Sanity Studio.
            </p>

            {!configured && (
              <div className="mb-6 p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold flex gap-2.5">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>Set <code>ADMIN_PASSWORD</code> in <code>.env.local</code> and Vercel Environment Variables to enable sign-in.</span>
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <label className="block text-xs font-black uppercase tracking-widest text-slate-400 mb-2">
                  Admin Passphrase
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white font-medium"
                />
              </div>

              {authError && (
                <p className="text-red-500 text-xs font-bold text-center">{authError}</p>
              )}

              <button
                type="submit"
                disabled={loggingIn || !configured}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 transition-all shadow-lg shadow-indigo-900/20"
              >
                {loggingIn ? 'Authenticating…' : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div className="max-w-5xl mx-auto space-y-8">
            {/* Header */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 shadow-sm">
              <div>
                <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 text-xs font-black uppercase tracking-widest mb-1">
                  <ShieldCheck size={16} /> Authenticated Admin
                </div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  Portfolio Content Dashboard
                </h1>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/studio"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-indigo-600 hover:text-white transition-all"
                >
                  <ExternalLink size={15} /> Open Sanity Studio
                </Link>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  <LogOut size={15} /> Sign Out
                </button>
              </div>
            </div>

            {!hasWriteToken && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-semibold flex gap-2.5">
                <AlertCircle size={16} className="shrink-0 mt-0.5" />
                <span>Add <code>SANITY_API_TOKEN</code> (with Editor permissions) to your environment variables to publish/delete posts and moderate comments directly here.</span>
              </div>
            )}

            {statusMsg && (
              <div
                className={`p-4 rounded-2xl text-sm font-bold ${
                  statusMsg.type === 'ok'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                    : 'bg-red-50 dark:bg-red-950/40 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800'
                }`}
              >
                {statusMsg.text}
              </div>
            )}

            {/* Tabs */}
            <div className="flex gap-3">
              <button
                onClick={() => setTab('posts')}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                  tab === 'posts'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800'
                }`}
              >
                <FileText size={16} /> Blog Posts ({posts.length})
              </button>
              <button
                onClick={() => setTab('comments')}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${
                  tab === 'comments'
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-800'
                }`}
              >
                <MessageSquare size={16} /> Comments ({comments.length})
              </button>
            </div>

            {tab === 'posts' ? (
              <div className="grid lg:grid-cols-5 gap-8">
                {/* Composer */}
                <form
                  onSubmit={handlePublish}
                  className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-7 space-y-5 shadow-sm"
                >
                  <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center gap-2">
                    <PlusCircle size={20} className="text-indigo-500" /> Publish New Blog Post
                  </h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Title</label>
                      <input
                        required
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="e.g. Sandboxed Code Review with Docker"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Read Time</label>
                      <input
                        value={readTime}
                        onChange={(e) => setReadTime(e.target.value)}
                        placeholder="5 min read"
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Custom Slug (optional)</label>
                    <input
                      value={slug}
                      onChange={(e) => setSlug(e.target.value)}
                      placeholder="auto-generated-from-title"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1.5">Short Excerpt (max 200 chars)</label>
                    <textarea
                      required
                      maxLength={200}
                      rows={2}
                      value={excerpt}
                      onChange={(e) => setExcerpt(e.target.value)}
                      placeholder="A brief summary shown on the blog list card..."
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-black uppercase tracking-widest text-slate-400 mb-1.5">
                      Article Body (separate paragraphs with blank lines; use ## for headings, &gt; for quotes)
                    </label>
                    <textarea
                      required
                      rows={10}
                      value={body}
                      onChange={(e) => setBody(e.target.value)}
                      placeholder="Write your article here..."
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={publishing || !hasWriteToken}
                    className="w-full py-3.5 bg-indigo-600 text-white rounded-xl font-black text-sm uppercase tracking-widest hover:bg-indigo-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 transition-all"
                  >
                    {publishing ? 'Publishing…' : 'Publish to Blog'}
                  </button>
                </form>

                {/* Existing Posts */}
                <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-7 space-y-4 shadow-sm">
                  <h2 className="text-lg font-black text-slate-900 dark:text-white">Published Sanity Posts</h2>
                  {posts.length === 0 ? (
                    <p className="text-sm text-slate-500 dark:text-slate-400">No Sanity posts yet. Publish your first post on the left.</p>
                  ) : (
                    <div className="space-y-3">
                      {posts.map((p) => (
                        <div key={p._id} className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex items-start justify-between gap-3">
                          <div>
                            <Link href={`/blog/${p.slug}`} className="font-bold text-sm text-slate-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400">
                              {p.title}
                            </Link>
                            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{p.excerpt}</p>
                          </div>
                          <button
                            onClick={() => handleDeletePost(p._id)}
                            aria-label="Delete post"
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors shrink-0"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-[2rem] p-7 space-y-4 shadow-sm">
                <h2 className="text-lg font-black text-slate-900 dark:text-white">Reader Comments Moderation</h2>
                {comments.length === 0 ? (
                  <p className="text-sm text-slate-500 dark:text-slate-400">No comments submitted yet.</p>
                ) : (
                  <div className="space-y-3">
                    {comments.map((c) => (
                      <div key={c._id} className="p-5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-100 dark:border-slate-700 flex flex-col sm:flex-row justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold text-sm text-slate-900 dark:text-white">{c.name}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${c.approved ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300'}`}>
                              {c.approved ? 'Approved' : 'Pending'}
                            </span>
                          </div>
                          {c.postTitle && <p className="text-[11px] font-bold text-indigo-600 dark:text-indigo-400 mb-1">On: {c.postTitle}</p>}
                          <p className="text-sm text-slate-600 dark:text-slate-300">{c.comment}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            onClick={() => handleToggleComment(c._id, !c.approved)}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-indigo-500"
                          >
                            {c.approved ? <><XCircle size={14} /> Hide</> : <><CheckCircle2 size={14} className="text-emerald-500" /> Approve</>}
                          </button>
                          <button
                            onClick={() => handleDeleteComment(c._id)}
                            className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                            aria-label="Delete comment"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
