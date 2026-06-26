import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { type: String, enum: ['comment', 'like', 'follow', 'system', 'subscription'], required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    link: { type: String, default: '' },
    read: { type: Boolean, default: false },
    payload: { type: Object, default: {} }
  },
  { timestamps: true }
);

export default mongoose.model('Notification', notificationSchema);
