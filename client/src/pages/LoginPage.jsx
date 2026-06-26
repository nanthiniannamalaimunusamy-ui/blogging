import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from '../features/auth/authSlice.js';

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector(state => state.auth);
  const [form, setForm] = useState({ email: '', password: '' });

  const submit = async event => {
    event.preventDefault();
    const action = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(action)) navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="glass-panel rounded-[2rem] p-8">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="mt-2 text-sm text-slate-400">Log in to manage your posts and subscribers.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label className="label-field">Email</label>
            <input className="input-field" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label-field">Password</label>
            <input className="input-field" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          <button className="btn-primary w-full" disabled={status === 'loading'}>{status === 'loading' ? 'Signing in...' : 'Login'}</button>
        </form>
        <div className="mt-6 flex items-center justify-between text-sm text-slate-400">
          <Link to="/forgot-password" className="hover:text-white">Forgot password?</Link>
          <Link to="/register" className="hover:text-white">Create account</Link>
        </div>
      </div>
    </div>
  );
}
