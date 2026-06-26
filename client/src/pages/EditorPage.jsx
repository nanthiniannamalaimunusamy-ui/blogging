import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { createBlogPost, fetchMyPosts, generateIdeas, generateSeo, updateBlogPost } from '../features/blog/blogSlice.js';
import MarkdownEditor from '../components/MarkdownEditor.jsx';

const emptyForm = { title: '', excerpt: '', content: '', categories: '', tags: '', seoTitle: '', seoDescription: '', status: 'published', premium: false };

export default function EditorPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { myPosts, aiIdeas, seoMeta } = useSelector(state => state.blog);
  const [form, setForm] = useState(emptyForm);
  const [coverImage, setCoverImage] = useState(null);

  useEffect(() => {
    dispatch(fetchMyPosts());
  }, [dispatch]);

  useEffect(() => {
    if (id) {
      const post = myPosts.find(item => item._id === id);
      if (post) {
        setForm({
          title: post.title,
          excerpt: post.excerpt,
          content: post.content,
          categories: (post.categories || []).join(', '),
          tags: (post.tags || []).join(', '),
          seoTitle: post.seoTitle || '',
          seoDescription: post.seoDescription || '',
          status: post.status || 'published',
          premium: post.premium || false
        });
      }
    }
  }, [id, myPosts]);

  const updateField = (field, value) => setForm(current => ({ ...current, [field]: value }));

  const handleSubmit = async event => {
    event.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (coverImage) formData.append('coverImage', coverImage);

    const action = id
      ? await dispatch(updateBlogPost({ id, payload: formData }))
      : await dispatch(createBlogPost({ formData }));

    if (createBlogPost.fulfilled.match(action) || updateBlogPost.fulfilled.match(action)) {
      navigate('/dashboard');
    }
  };

  const requestIdeas = () => dispatch(generateIdeas({ topic: form.title || form.excerpt || 'AI blogging' }));
  const requestSeo = () => dispatch(generateSeo({ title: form.title, content: form.content }));

  return (
    <div className="space-y-8">
      <div className="glass-panel rounded-[2rem] p-8">
        <h1 className="text-3xl font-bold">{id ? 'Edit post' : 'Create a post'}</h1>
        <div className="mt-4 flex flex-wrap gap-3">
          <button type="button" className="btn-secondary" onClick={requestIdeas}>AI ideas</button>
          <button type="button" className="btn-secondary" onClick={requestSeo}>Generate SEO</button>
        </div>
        {aiIdeas ? <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">{aiIdeas}</pre> : null}
        {seoMeta ? <pre className="mt-4 whitespace-pre-wrap rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">{JSON.stringify(seoMeta, null, 2)}</pre> : null}
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="label-field">Title</label>
            <input className="input-field" value={form.title} onChange={e => updateField('title', e.target.value)} />
          </div>
          <div>
            <label className="label-field">Cover image</label>
            <input className="input-field" type="file" accept="image/*" onChange={e => setCoverImage(e.target.files?.[0] || null)} />
          </div>
        </div>
        <div>
          <label className="label-field">Excerpt</label>
          <textarea className="input-field min-h-32" value={form.excerpt} onChange={e => updateField('excerpt', e.target.value)} />
        </div>
        <MarkdownEditor value={form.content} onChange={value => updateField('content', value)} />
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <label className="label-field">Categories</label>
            <input className="input-field" value={form.categories} onChange={e => updateField('categories', e.target.value)} placeholder="AI, Growth" />
          </div>
          <div>
            <label className="label-field">Tags</label>
            <input className="input-field" value={form.tags} onChange={e => updateField('tags', e.target.value)} placeholder="seo, ai" />
          </div>
          <div>
            <label className="label-field">Status</label>
            <select className="input-field" value={form.status} onChange={e => updateField('status', e.target.value)}>
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="label-field">SEO title</label>
            <input className="input-field" value={form.seoTitle} onChange={e => updateField('seoTitle', e.target.value)} />
          </div>
          <div>
            <label className="label-field">SEO description</label>
            <input className="input-field" value={form.seoDescription} onChange={e => updateField('seoDescription', e.target.value)} />
          </div>
        </div>
        <button className="btn-primary">{id ? 'Update post' : 'Publish post'}</button>
      </form>
    </div>
  );
}
