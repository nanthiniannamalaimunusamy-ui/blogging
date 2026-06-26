import stripe from '../config/stripe.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';
import { createNotification } from '../services/notificationService.js';

export const createCheckoutSession = catchAsync(async (req, res, next) => {
  if (!stripe) return next(new AppError('Stripe is not configured', 500));

  const priceId = process.env.STRIPE_PRICE_ID;
  if (!priceId) return next(new AppError('STRIPE_PRICE_ID is required', 500));

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    customer_email: req.user.email,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/subscription/success`,
    cancel_url: `${process.env.CLIENT_URL || 'http://localhost:5173'}/subscription`
  });

  res.status(200).json({ status: 'success', data: { url: session.url } });
});

export const stripeWebhook = async (req, res) => {
  if (!stripe) {
    return res.status(200).json({ received: true });
  }

  const sig = req.headers['stripe-signature'];
  let event = req.body;

  if (process.env.STRIPE_WEBHOOK_SECRET && sig) {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const user = await User.findOne({ email: session.customer_email });
    if (user) {
      user.premium = true;
      user.premiumUntil = null;
      await user.save();
      await createNotification({
        user: user._id,
        type: 'subscription',
        title: 'Premium activated',
        message: 'Your premium subscription is now active.'
      });
    }
  }

  res.status(200).json({ received: true });
};
