import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { requestPasswordReset } from '../features/auth/authSlice.js';

export default function ForgotPasswordPage() {
  const dispatch = useDispatch();
  const { status, error } = useSelector(state => state.auth);
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const submit = async event => {
    event.preventDefault();
    const action = await dispatch(requestPasswordReset({ email }));
    if (requestPasswordReset.fulfilled.match(action)) setSent(true);
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="glass-panel rounded-[2rem] p-8">
        <h1 className="text-3xl font-bold">Forgot password</h1>
        <p className="mt-2 text-sm text-slate-400">We will send a reset link to your inbox.</p>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label className="label-field">Email</label>
            <input className="input-field" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          {sent ? <p className="text-sm text-emerald-300">Reset link sent. Check your email.</p> : null}
          <button className="btn-primary w-full" disabled={status === 'loading'}>{status === 'loading' ? 'Sending...' : 'Send reset link'}</button>
        </form>
      </div>
    </div>
  );
}
