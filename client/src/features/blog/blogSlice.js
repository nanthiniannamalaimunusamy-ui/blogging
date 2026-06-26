import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api.js';

const initialState = {
  posts: [],
  currentPost: null,
  comments: [],
  myPosts: [],
  bookmarks: [],
  notifications: [],
  analytics: null,
  dashboard: null,
  aiIdeas: '',
  seoMeta: null,
  loading: false,
  error: null
};

export const fetchPosts = createAsyncThunk('blog/fetchPosts', async params => {
  const { data } = await api.get('/posts', { params });
  return data.data.posts;
});

export const fetchPostBySlug = createAsyncThunk('blog/fetchPostBySlug', async slug => {
  const { data } = await api.get(`/posts/${slug}`);
  return data.data;
});

export const fetchMyPosts = createAsyncThunk('blog/fetchMyPosts', async () => {
  const { data } = await api.get('/posts/mine');
  return data.data.posts;
});

export const fetchAnalytics = createAsyncThunk('blog/fetchAnalytics', async () => {
  const { data } = await api.get('/posts/mine/analytics');
  return data.data;
});

export const createBlogPost = createAsyncThunk('blog/createBlogPost', async payload => {
  const { data } = await api.post('/posts', payload.formData || payload);
  return data.data.post;
});

export const updateBlogPost = createAsyncThunk('blog/updateBlogPost', async ({ id, payload }) => {
  const { data } = await api.patch(`/posts/${id}`, payload.formData || payload);
  return data.data.post;
});

export const deleteBlogPost = createAsyncThunk('blog/deleteBlogPost', async id => {
  await api.delete(`/posts/${id}`);
  return id;
});

export const togglePostLike = createAsyncThunk('blog/togglePostLike', async id => {
  const { data } = await api.post(`/posts/${id}/like`);
  return { id, ...data.data };
});

export const togglePostBookmark = createAsyncThunk('blog/togglePostBookmark', async id => {
  const { data } = await api.post(`/posts/${id}/bookmark`);
  return { id, ...data.data };
});

export const addPostComment = createAsyncThunk('blog/addPostComment', async ({ id, content }) => {
  const { data } = await api.post(`/posts/${id}/comments`, { content });
  return data.data.comment;
});

export const fetchBookmarks = createAsyncThunk('blog/fetchBookmarks', async () => {
  const { data } = await api.get('/users/bookmarks');
  return data.data.bookmarks;
});

export const fetchNotifications = createAsyncThunk('blog/fetchNotifications', async () => {
  const { data } = await api.get('/notifications');
  return data.data.notifications;
});

export const markNotificationRead = createAsyncThunk('blog/markNotificationRead', async id => {
  const { data } = await api.patch(`/notifications/${id}/read`);
  return data.data.notification;
});

export const fetchDashboard = createAsyncThunk('blog/fetchDashboard', async () => {
  const { data } = await api.get('/admin/dashboard');
  return data.data;
});

export const generateIdeas = createAsyncThunk('blog/generateIdeas', async payload => {
  const { data } = await api.post('/ai/ideas', payload);
  return data.data.ideas;
});

export const generateSeo = createAsyncThunk('blog/generateSeo', async payload => {
  const { data } = await api.post('/ai/seo', payload);
  return data.data;
});

export const createCheckoutSession = createAsyncThunk('blog/createCheckoutSession', async () => {
  const { data } = await api.post('/payments/checkout');
  return data.data.url;
});

const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    clearCurrentPost(state) {
      state.currentPost = null;
      state.comments = [];
    }
  },
  extraReducers: builder => {
    const setLoading = state => {
      state.loading = true;
      state.error = null;
    };
    const setError = (state, action) => {
      state.loading = false;
      state.error = action.error.message;
    };

    builder
      .addCase(fetchPosts.pending, setLoading)
      .addCase(fetchPostBySlug.pending, setLoading)
      .addCase(fetchMyPosts.pending, setLoading)
      .addCase(fetchAnalytics.pending, setLoading)
      .addCase(fetchBookmarks.pending, setLoading)
      .addCase(fetchNotifications.pending, setLoading)
      .addCase(fetchDashboard.pending, setLoading)
      .addCase(generateIdeas.pending, setLoading)
      .addCase(generateSeo.pending, setLoading)
      .addCase(createCheckoutSession.pending, setLoading)
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
      })
      .addCase(fetchPostBySlug.fulfilled, (state, action) => {
        state.loading = false;
        state.currentPost = action.payload.post;
        state.comments = action.payload.comments;
      })
      .addCase(fetchMyPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts = action.payload;
      })
      .addCase(fetchAnalytics.fulfilled, (state, action) => {
        state.loading = false;
        state.analytics = action.payload;
      })
      .addCase(createBlogPost.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts.unshift(action.payload);
      })
      .addCase(updateBlogPost.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts = state.myPosts.map(post => (post._id === action.payload._id ? action.payload : post));
        if (state.currentPost?._id === action.payload._id) state.currentPost = action.payload;
      })
      .addCase(deleteBlogPost.fulfilled, (state, action) => {
        state.loading = false;
        state.myPosts = state.myPosts.filter(post => post._id !== action.payload);
      })
      .addCase(togglePostLike.fulfilled, (state, action) => {
        state.loading = false;
        if (state.currentPost?._id === action.payload.id) {
          state.currentPost.likesCount = action.payload.likesCount;
        }
      })
      .addCase(togglePostBookmark.fulfilled, (state, action) => {
        state.loading = false;
        state.bookmarks = action.payload.bookmarked
          ? [...state.bookmarks, action.payload.id]
          : state.bookmarks.filter(id => id !== action.payload.id);
      })
      .addCase(addPostComment.fulfilled, (state, action) => {
        state.loading = false;
        state.comments.unshift(action.payload);
      })
      .addCase(fetchBookmarks.fulfilled, (state, action) => {
        state.loading = false;
        state.bookmarks = action.payload;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.loading = false;
        state.notifications = action.payload;
      })
      .addCase(markNotificationRead.fulfilled, (state, action) => {
        state.notifications = state.notifications.map(item => (item._id === action.payload._id ? action.payload : item));
      })
      .addCase(fetchDashboard.fulfilled, (state, action) => {
        state.loading = false;
        state.dashboard = action.payload;
      })
      .addCase(generateIdeas.fulfilled, (state, action) => {
        state.loading = false;
        state.aiIdeas = action.payload;
      })
      .addCase(generateSeo.fulfilled, (state, action) => {
        state.loading = false;
        state.seoMeta = action.payload;
      })
      .addCase(createCheckoutSession.fulfilled, (state) => {
        state.loading = false;
      })
      .addMatcher(action => action.type.endsWith('/pending'), setLoading)
      .addMatcher(action => action.type.endsWith('/rejected'), setError);
  }
});

export const { clearCurrentPost } = blogSlice.actions;
export default blogSlice.reducer;
