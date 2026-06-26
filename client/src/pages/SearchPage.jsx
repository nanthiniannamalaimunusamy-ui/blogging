import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/blog/blogSlice.js';
import PostCard from '../components/PostCard.jsx';

export default function SearchPage() {
  const dispatch = useDispatch();
  const { posts } = useSelector(state => state.blog);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [tag, setTag] = useState('');

  useEffect(() => {
    dispatch(fetchPosts({ q: query, category, tag, limit: 24 }));
  }, [dispatch, query, category, tag]);

  const filters = useMemo(() => [
    { label: 'AI', value: 'AI' },
    { label: 'Product', value: 'Product' },
    { label: 'Growth', value: 'Growth' },
    { label: 'Blogging', value: 'Blogging' }
  ], []);

  return (
    <div className="space-y-8">
      <div className="glass-panel rounded-[2rem] p-6">
        <h1 className="text-3xl font-bold">Search posts</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <input className="input-field" placeholder="Search keywords" value={query} onChange={e => setQuery(e.target.value)} />
          <select className="input-field" value={category} onChange={e => setCategory(e.target.value)}>
            <option value="">All categories</option>
            {filters.map(option => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
          <input className="input-field" placeholder="Tag" value={tag} onChange={e => setTag(e.target.value)} />
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {posts.map(post => <PostCard key={post._id} post={post} />)}
      </div>
    </div>
  );
}
