import { useDispatch, useSelector } from 'react-redux';
import { createCheckoutSession } from '../features/blog/blogSlice.js';

export default function SubscriptionPage({ success = false }) {
  const dispatch = useDispatch();
  const { user } = useSelector(state => state.auth);

  const goPremium = async () => {
    const action = await dispatch(createCheckoutSession());
    if (createCheckoutSession.fulfilled.match(action) && action.payload) {
      window.location.href = action.payload;
    }
  };

  if (success) {
    return (
      <div className="mx-auto max-w-2xl rounded-[2rem] border border-emerald-400/30 bg-emerald-400/10 p-10 text-center">
        <h1 className="text-4xl font-black text-white">Premium activated</h1>
        <p className="mt-4 text-slate-200">Your subscription is now active. You can publish premium content and unlock special workflows.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-8 rounded-[2rem] glass-panel p-10">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-300">Premium</p>
        <h1 className="mt-3 text-4xl font-black">Monetize your expertise</h1>
        <p className="mt-4 text-slate-300">Charge for premium posts, unlock advanced AI tools, and build a loyal audience with a paid publishing workflow.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-slate-400">Account</p>
          <p className="mt-2 text-xl font-semibold">{user?.premium ? 'Active premium' : 'Free plan'}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-slate-400">Included</p>
          <p className="mt-2 text-xl font-semibold">Subscriptions, premium posts, analytics</p>
        </div>
      </div>
      <button className="btn-primary" onClick={goPremium}>Upgrade with Stripe</button>
    </div>
  );
}
