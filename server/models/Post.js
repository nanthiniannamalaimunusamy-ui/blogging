import mongoose from 'mongoose';
import slugify from 'slugify';

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true, maxlength: 160 },
    slug: { type: String, unique: true },
    excerpt: { type: String, required: [true, 'Excerpt is required'], maxlength: 300 },
    content: { type: String, required: [true, 'Content is required'] },
    coverImage: { type: String, default: '' },
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    categories: [{ type: String, trim: true }],
    tags: [{ type: String, trim: true }],
    status: { type: String, enum: ['draft', 'published'], default: 'published' },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    commentsCount: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    seoTitle: { type: String, default: '' },
    seoDescription: { type: String, default: '' },
    aiSuggestions: [{ type: String }],
    premium: { type: Boolean, default: false },
    publishedAt: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

postSchema.pre('save', function makeSlug(next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true, trim: true });
  }
  next();
});

postSchema.index({ title: 'text', excerpt: 'text', content: 'text', tags: 'text', categories: 'text' });

export default mongoose.model('Post', postSchema);
