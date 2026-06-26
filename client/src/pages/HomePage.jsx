import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchPosts } from '../features/blog/blogSlice.js';
import PostCard from '../components/PostCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';

export default function HomePage() {
  const dispatch = useDispatch();
  const { posts, loading } = useSelector(state => state.blog);

  useEffect(() => {
    dispatch(fetchPosts({ limit: 9 }));
  }, [dispatch]);

  return (
    <div className="space-y-16">
      <section className="glass-panel overflow-hidden rounded-[2.5rem] p-8 md:p-14">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.4em] text-cyan-300">AI-powered publishing</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-black tracking-tight text-white md:text-6xl">Build, publish, and monetize a modern blog faster.</h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">Create markdown posts with live preview, get AI content ideas, launch premium content with Stripe, and keep your audience engaged with realtime notifications.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/register" className="btn-primary">Start writing</Link>
              <Link to="/search" className="btn-secondary">Explore content</Link>
            </div>
          </div>
          <div className="grid gap-4 rounded-[2rem] border border-white/10 bg-slate-900/80 p-6">
            <div className="rounded-2xl bg-white/5 p-5">
              <p className="text-sm text-slate-400">AI Assistant</p>
              <p className="mt-2 text-xl font-semibold text-white">SEO metadata, outlines, and ideas on demand.</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-5">
              <p className="text-sm text-slate-400">Monetization</p>
              <p className="mt-2 text-xl font-semibold text-white">Premium subscriptions and author follow workflows.</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-5">
              <p className="text-sm text-slate-400">Realtime</p>
              <p className="mt-2 text-xl font-semibold text-white">Socket notifications for comments, likes, and follows.</p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <SectionHeader
          eyebrow="Latest stories"
          title="Featured posts"
          description="A polished reading experience with categories, likes, comments, bookmarks, and author profiles."
        />
        {loading ? <p className="text-slate-400">Loading posts...</p> : null}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {posts.map(post => <PostCard key={post._id} post={post} />)}
        </div>
      </section>
    </div>
  );
}
