import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { fetchAnalytics, fetchBookmarks, fetchMyPosts } from '../features/blog/blogSlice.js';
import SectionHeader from '../components/SectionHeader.jsx';

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);
  const { myPosts, analytics, bookmarks } = useSelector(state => state.blog);

  useEffect(() => {
    dispatch(fetchMyPosts());
    dispatch(fetchAnalytics());
    dispatch(fetchBookmarks());
  }, [dispatch]);

  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="Workspace"
        title={`Welcome back, ${user?.name || 'creator'}`}
        description="Track posts, analytics, and saved drafts in one place."
        action={<Link to="/editor" className="btn-primary">New post</Link>}
      />
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { label: 'Views', value: analytics?.summary?.views || 0 },
          { label: 'Likes', value: analytics?.summary?.likes || 0 },
          { label: 'Comments', value: analytics?.summary?.comments || 0 }
        ].map(item => (
          <div key={item.label} className="glass-panel rounded-[2rem] p-6">
            <p className="text-sm text-slate-400">{item.label}</p>
            <p className="mt-3 text-4xl font-black text-white">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="glass-panel rounded-[2rem] p-6">
          <h2 className="text-2xl font-bold">My posts</h2>
          <div className="mt-6 space-y-4">
            {myPosts.map(post => (
              <div key={post._id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="font-semibold text-white">{post.title}</p>
                <div className="mt-3 flex gap-3 text-sm">
                  <Link to={`/editor/${post._id}`} className="text-cyan-300">Edit</Link>
                  <Link to={`/posts/${post.slug}`} className="text-slate-300">View</Link>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="glass-panel rounded-[2rem] p-6">
          <h2 className="text-2xl font-bold">Saved bookmarks</h2>
          <div className="mt-6 space-y-4">
            {bookmarks.map(post => (
              <div key={post._id || post} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">{post.title || 'Saved post'}</div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
