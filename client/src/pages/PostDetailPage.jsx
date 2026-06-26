import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { addPostComment, fetchPostBySlug, togglePostBookmark, togglePostLike } from '../features/blog/blogSlice.js';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function PostDetailPage() {
  const dispatch = useDispatch();
  const { slug } = useParams();
  const { currentPost, comments, loading } = useSelector(state => state.blog);
  const { user } = useSelector(state => state.auth);
  const [comment, setComment] = useState('');

  useEffect(() => {
    dispatch(fetchPostBySlug(slug));
  }, [dispatch, slug]);

  const submitComment = async event => {
    event.preventDefault();
    if (!comment.trim()) return;
    await dispatch(addPostComment({ id: currentPost._id, content: comment }));
    setComment('');
  };

  if (loading && !currentPost) return <p className="text-slate-400">Loading post...</p>;
  if (!currentPost) return null;

  return (
    <article className="space-y-10">
      <section className="glass-panel overflow-hidden rounded-[2.5rem]">
        <img src={currentPost.coverImage || 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1600&q=80'} alt={currentPost.title} className="h-80 w-full object-cover" />
        <div className="space-y-6 p-8 md:p-10">
          <div className="flex flex-wrap gap-2 text-xs text-slate-300">
            {currentPost.categories?.map(category => <span key={category} className="rounded-full bg-white/5 px-3 py-1">{category}</span>)}
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white md:text-6xl">{currentPost.title}</h1>
          <p className="max-w-3xl text-lg text-slate-300">{currentPost.excerpt}</p>
          <div className="flex flex-wrap items-center gap-3 text-sm text-slate-400">
            <Link to={`/profile/${currentPost.author?._id}`} className="text-white hover:underline">{currentPost.author?.name}</Link>
            <span>{currentPost.views} views</span>
            <span>{currentPost.likes?.length || 0} likes</span>
          </div>
          <div className="flex flex-wrap gap-3">
            {user ? <button className="btn-primary" onClick={() => dispatch(togglePostLike(currentPost._id))}>Like</button> : null}
            {user ? <button className="btn-secondary" onClick={() => dispatch(togglePostBookmark(currentPost._id))}>Bookmark</button> : null}
          </div>
        </div>
      </section>
      <section className="glass-panel rounded-[2rem] p-8">
        <ReactMarkdown remarkPlugins={[remarkGfm]} className="prose prose-invert max-w-none">{currentPost.content}</ReactMarkdown>
      </section>
      <section className="glass-panel rounded-[2rem] p-8">
        <h2 className="text-2xl font-bold">Comments</h2>
        <form onSubmit={submitComment} className="mt-6 space-y-4">
          <textarea className="input-field min-h-32" value={comment} onChange={e => setComment(e.target.value)} placeholder="Write a thoughtful comment..." />
          <button className="btn-primary" disabled={!user}>Post comment</button>
        </form>
        <div className="mt-8 space-y-4">
          {comments.map(item => (
            <div key={item._id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between text-sm text-slate-400">
                <span>{item.author?.name}</span>
                <span>{new Date(item.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="mt-3 text-slate-200">{item.content}</p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
