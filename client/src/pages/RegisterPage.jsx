import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../features/auth/authSlice.js';

export default function RegisterPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { status, error } = useSelector(state => state.auth);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'reader' });

  const submit = async event => {
    event.preventDefault();
    const action = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(action)) navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="glass-panel rounded-[2rem] p-8">
        <h1 className="text-3xl font-bold">Create account</h1>
        <p className="mt-2 text-sm text-slate-400">Choose a role and start publishing or reading.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label className="label-field">Name</label>
            <input className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
          </div>
          <div>
            <label className="label-field">Email</label>
            <input className="input-field" type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <label className="label-field">Password</label>
            <input className="input-field" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
          </div>
          <div>
            <label className="label-field">Role</label>
            <select className="input-field" value={form.role} onChange={e => setForm({ ...form, role: e.target.value })}>
              <option value="reader">Reader</option>
              <option value="author">Author</option>
            </select>
          </div>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          <button className="btn-primary w-full" disabled={status === 'loading'}>{status === 'loading' ? 'Creating account...' : 'Register'}</button>
        </form>
        <div className="mt-6 text-sm text-slate-400">
          Already have an account? <Link to="/login" className="text-white">Login</Link>
        </div>
      </div>
    </div>
  );
}
