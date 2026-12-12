import { useEffect, useState } from 'react';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';
import { Bell, Calendar } from 'lucide-react';

const NoticesPage = () => {
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/school/notices'), api.get('/school/events')])
      .then(([nRes, eRes]) => {
        setNotices(nRes.data.data);
        setEvents(eRes.data.data);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-slate-900">Notices & School Events</h1>
        <p className="mt-2 text-slate-600">Stay updated with official circulars and campus activities</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Bell className="h-6 w-6 text-indigo-600" /> Notices
          </h2>
          {notices.map((n) => (
            <div key={n._id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                  {n.category}
                </span>
                <span className="text-xs text-slate-400">
                  {new Date(n.createdAt).toLocaleDateString()}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{n.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{n.content}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <h2 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
            <Calendar className="h-6 w-6 text-indigo-600" /> Upcoming Events
          </h2>
          {events.map((ev) => (
            <div key={ev._id} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  {ev.category}
                </span>
                <span className="text-xs font-medium text-slate-500">
                  {new Date(ev.date).toLocaleDateString()}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-bold text-slate-900">{ev.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{ev.description}</p>
              <p className="mt-2 text-xs text-slate-500">Location: {ev.location}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NoticesPage;
