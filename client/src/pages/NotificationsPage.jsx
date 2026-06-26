import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchNotifications, markNotificationRead } from '../features/blog/blogSlice.js';

export default function NotificationsPage() {
  const dispatch = useDispatch();
  const { notifications } = useSelector(state => state.blog);

  useEffect(() => {
    dispatch(fetchNotifications());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      <h1 className="text-4xl font-black">Notifications</h1>
      <div className="space-y-4">
        {notifications.map(notification => (
          <button
            type="button"
            key={notification._id}
            onClick={() => dispatch(markNotificationRead(notification._id))}
            className="w-full rounded-3xl border border-white/10 bg-white/5 p-5 text-left transition hover:bg-white/10"
          >
            <div className="flex items-center justify-between">
              <p className="font-semibold text-white">{notification.title}</p>
              <span className="text-xs text-slate-400">{notification.read ? 'Read' : 'Unread'}</span>
            </div>
            <p className="mt-2 text-sm text-slate-300">{notification.message}</p>
          </button>
        ))}
      </div>
    </div>
  );
}
