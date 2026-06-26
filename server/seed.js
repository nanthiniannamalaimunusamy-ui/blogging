import dotenv from 'dotenv';
dotenv.config();

import connectDB from './config/db.js';
import User from './models/User.js';
import Post from './models/Post.js';

await connectDB();

await Promise.all([User.deleteMany({}), Post.deleteMany({})]);

const admin = await User.create({
  name: 'Admin User',
  email: 'admin@demo.com',
  password: 'Admin123!',
  role: 'admin',
  bio: 'Platform administrator'
});

const author = await User.create({
  name: 'Author One',
  email: 'author@demo.com',
  password: 'Author123!',
  role: 'author',
  bio: 'Writes about AI, product, and growth'
});

const reader = await User.create({
  name: 'Reader One',
  email: 'reader@demo.com',
  password: 'Reader123!',
  role: 'reader',
  bio: 'Enjoys quality long-form content'
});

await Post.create([
  {
    title: 'Building AI Products That People Trust',
    excerpt: 'A practical framework for shipping trustworthy AI experiences.',
    content: '# Building AI Products That People Trust\n\nStart with clarity, transparency, and human oversight.',
    author: author._id,
    categories: ['AI', 'Product'],
    tags: ['ai', 'trust', 'product'],
    seoTitle: 'AI Product Trust Framework',
    seoDescription: 'Learn how to ship trustworthy AI products with clear guardrails and UX patterns.'
  },
  {
    title: 'The Creator Stack for Modern Blogging',
    excerpt: 'A modern stack for writing, publishing, and growing a content brand.',
    content: '# The Creator Stack for Modern Blogging\n\nUse structured content workflows, analytics, and subscriptions.',
    author: admin._id,
    categories: ['Blogging', 'Growth'],
    tags: ['blogging', 'seo', 'growth'],
    seoTitle: 'Creator Stack for Blogging',
    seoDescription: 'A practical guide to building a modern blogging stack with AI and subscriptions.'
  }
]);

reader.following.push(author._id);
await reader.save();
author.followers.push(reader._id);
await author.save();

console.log('Seed complete');
process.exit(0);
