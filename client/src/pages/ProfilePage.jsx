import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api.js';

export default function ProfilePage() {
  const { id } = useParams();
  const { user: currentUser } = useSelector(state => state.auth);
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    api.get(`/users/${id}`).then(response => {
      setProfile(response.data.data.user);
      setPosts(response.data.data.posts);
    });
  }, [id]);

  if (!profile) return <p className="text-slate-400">Loading profile...</p>;

  return (
    <div className="space-y-8">
      <section className="glass-panel rounded-[2rem] p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-black">{profile.name}</h1>
            <p className="mt-2 text-slate-400">{profile.bio || 'No bio provided yet.'}</p>
            <div className="mt-4 flex flex-wrap gap-2 text-sm text-slate-300">
              <span className="rounded-full bg-white/5 px-3 py-1">{profile.role}</span>
              <span className="rounded-full bg-white/5 px-3 py-1">{profile.followers?.length || 0} followers</span>
              <span className="rounded-full bg-white/5 px-3 py-1">{profile.following?.length || 0} following</span>
            </div>
          </div>
          {currentUser && currentUser._id !== profile.id ? <button className="btn-primary">Follow</button> : null}
        </div>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold">Published posts</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {posts.map(post => (
            <article key={post._id} className="glass-panel rounded-[2rem] p-6">
              <h3 className="text-xl font-semibold">{post.title}</h3>
              <p className="mt-3 text-sm text-slate-400">{post.excerpt}</p>
              <Link to={`/posts/${post.slug}`} className="mt-5 inline-flex text-cyan-300">Read post</Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
