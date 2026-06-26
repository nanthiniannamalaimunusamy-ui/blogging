import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api.js';

const initialState = {
  user: null,
  token: localStorage.getItem('token') || null,
  status: 'idle',
  error: null
};

const persistAuth = (token, user) => {
  if (token) localStorage.setItem('token', token);
  else localStorage.removeItem('token');
  if (user) localStorage.setItem('user', JSON.stringify(user));
  else localStorage.removeItem('user');
};

export const hydrateAuth = createAsyncThunk('auth/hydrate', async () => {
  const storedUser = localStorage.getItem('user');
  const token = localStorage.getItem('token');
  if (storedUser && token) {
    return { user: JSON.parse(storedUser), token };
  }
  if (!token) return { user: null, token: null };
  const { data } = await api.get('/auth/me');
  return { user: data.data.user, token };
});

export const registerUser = createAsyncThunk('auth/registerUser', async payload => {
  const { data } = await api.post('/auth/register', payload);
  return data.data;
});

export const loginUser = createAsyncThunk('auth/loginUser', async payload => {
  const { data } = await api.post('/auth/login', payload);
  return data.data;
});

export const logoutUser = createAsyncThunk('auth/logoutUser', async () => {
  await api.post('/auth/logout');
  return true;
});

export const saveProfile = createAsyncThunk('auth/saveProfile', async payload => {
  const { data } = await api.patch('/auth/me', payload);
  return data.data;
});

export const requestPasswordReset = createAsyncThunk('auth/requestPasswordReset', async payload => {
  const { data } = await api.post('/auth/forgot-password', payload);
  return data;
});

export const resetPassword = createAsyncThunk('auth/resetPassword', async ({ token, password }) => {
  const { data } = await api.patch(`/auth/reset-password/${token}`, { password });
  return data.data;
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.status = 'succeeded';
      state.error = null;
      persistAuth(action.payload.token, action.payload.user);
    },
    clearAuth(state) {
      state.user = null;
      state.token = null;
      state.status = 'idle';
      state.error = null;
      persistAuth(null, null);
    }
  },
  extraReducers: builder => {
    const pending = state => {
      state.status = 'loading';
      state.error = null;
    };
    const rejected = (state, action) => {
      state.status = 'failed';
      state.error = action.error.message;
    };

    builder
      .addCase(hydrateAuth.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = 'succeeded';
        if (action.payload.token) persistAuth(action.payload.token, action.payload.user);
      })
      .addCase(registerUser.pending, pending)
      .addCase(loginUser.pending, pending)
      .addCase(saveProfile.pending, pending)
      .addCase(requestPasswordReset.pending, pending)
      .addCase(resetPassword.pending, pending)
      .addCase(registerUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = 'succeeded';
        persistAuth(action.payload.token, action.payload.user);
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = 'succeeded';
        persistAuth(action.payload.token, action.payload.user);
      })
      .addCase(saveProfile.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.status = 'succeeded';
        persistAuth(state.token, action.payload.user);
      })
      .addCase(requestPasswordReset.fulfilled, (state) => {
        state.status = 'succeeded';
      })
      .addCase(resetPassword.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.status = 'succeeded';
        persistAuth(action.payload.token, action.payload.user);
      })
      .addCase(logoutUser.fulfilled, state => {
        state.user = null;
        state.token = null;
        state.status = 'idle';
        persistAuth(null, null);
      })
      .addMatcher(action => action.type.endsWith('/rejected'), rejected);
  }
});

export const { setCredentials, clearAuth } = authSlice.actions;
export default authSlice.reducer;
