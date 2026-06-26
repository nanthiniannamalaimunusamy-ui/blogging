import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { resetPassword } from '../features/auth/authSlice.js';

export default function ResetPasswordPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useParams();
  const { status, error } = useSelector(state => state.auth);
  const [password, setPassword] = useState('');

  const submit = async event => {
    event.preventDefault();
    const action = await dispatch(resetPassword({ token, password }));
    if (resetPassword.fulfilled.match(action)) navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md py-12">
      <div className="glass-panel rounded-[2rem] p-8">
        <h1 className="text-3xl font-bold">Reset password</h1>
        <form onSubmit={submit} className="mt-8 space-y-5">
          <div>
            <label className="label-field">New password</label>
            <input className="input-field" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          {error ? <p className="text-sm text-rose-300">{error}</p> : null}
          <button className="btn-primary w-full" disabled={status === 'loading'}>{status === 'loading' ? 'Updating...' : 'Reset password'}</button>
        </form>
      </div>
    </div>
  );
}
