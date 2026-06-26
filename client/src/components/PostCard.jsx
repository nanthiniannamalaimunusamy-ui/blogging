import { Link } from 'react-router-dom';

export default function PostCard({ post }) {
  return (
    <article className="glass-panel group overflow-hidden rounded-[2rem]">
      <img src={post.coverImage || 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=1200&q=80'} alt={post.title} className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="space-y-4 p-6">
        <div className="flex flex-wrap gap-2 text-xs text-slate-300">
          {(post.categories || []).slice(0, 3).map(category => <span key={category} className="rounded-full bg-white/5 px-3 py-1">{category}</span>)}
        </div>
        <div>
          <h3 className="text-2xl font-semibold text-white">{post.title}</h3>
          <p className="mt-3 text-sm leading-6 text-slate-300">{post.excerpt}</p>
        </div>
        <div className="flex items-center justify-between text-sm text-slate-400">
          <span>{post.author?.name}</span>
          <span>{post.views || 0} views</span>
        </div>
        <div className="flex items-center justify-between">
          <Link to={`/posts/${post.slug}`} className="btn-primary">Read article</Link>
          <Link to={`/profile/${post.author?._id || post.author?.id || ''}`} className="text-sm text-slate-300 hover:text-white">Author profile</Link>
        </div>
      </div>
    </article>
  );
}
