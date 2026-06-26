import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDashboard } from '../features/blog/blogSlice.js';

export default function AdminPage() {
  const dispatch = useDispatch();
  const { dashboard } = useSelector(state => state.blog);

  useEffect(() => {
    dispatch(fetchDashboard());
  }, [dispatch]);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-black">Admin dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-6">
        {Object.entries(dashboard?.stats || {}).map(([key, value]) => (
          <div key={key} className="glass-panel rounded-[2rem] p-6">
            <p className="text-sm text-slate-400">{key}</p>
            <p className="mt-3 text-3xl font-black">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <section className="glass-panel rounded-[2rem] p-6">
          <h2 className="text-2xl font-bold">Recent posts</h2>
          <div className="mt-4 space-y-3">
            {(dashboard?.recentPosts || []).map(post => <div key={post._id} className="rounded-2xl bg-white/5 p-4 text-sm">{post.title}</div>)}
          </div>
        </section>
        <section className="glass-panel rounded-[2rem] p-6">
          <h2 className="text-2xl font-bold">Recent users</h2>
          <div className="mt-4 space-y-3">
            {(dashboard?.recentUsers || []).map(user => <div key={user._id} className="rounded-2xl bg-white/5 p-4 text-sm">{user.name} - {user.role}</div>)}
          </div>
        </section>
      </div>
    </div>
  );
}
