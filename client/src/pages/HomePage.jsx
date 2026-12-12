import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { ArrowRight, BookOpen, Calendar, Bell, Award, Users, Building2 } from 'lucide-react';

const HomePage = () => {
  const [notices, setNotices] = useState([]);
  const [events, setEvents] = useState([]);
  const [programs, setPrograms] = useState([]);

  useEffect(() => {
    Promise.all([
      api.get('/school/notices'),
      api.get('/school/events'),
      api.get('/school/programs'),
    ])
      .then(([nRes, eRes, pRes]) => {
        setNotices(nRes.data.data.slice(0, 3));
        setEvents(eRes.data.data.slice(0, 3));
        setPrograms(pRes.data.data.slice(0, 4));
      })
      .catch(() => { });
  }, []);

  return (
    <div>
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 py-20 text-white lg:py-28">
        <div className="mx-auto max-w-7xl px-4">
          <div className="max-w-2xl space-y-6">
            <span className="inline-block rounded-full bg-indigo-500/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300">
              Admissions Open 2026–2027
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Shaping Future Leaders Through Holistic Education
            </h1>
            <p className="text-lg text-slate-300">
              Kerala EM School (KEMS), established in 2008 in Rottavalasa, Srikakulam, offers quality English-medium education for Grades 1–10 under the Andhra Pradesh State Board.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                Apply for Admission <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Explore Academics
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white py-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 text-center lg:grid-cols-4">
          {[
            { icon: Users, value: 'Est. 2008', label: 'Years of Excellence' },
            { icon: BookOpen, value: 'Grades 1–10', label: 'AP State Board' },
            { icon: Award, value: 'English', label: 'Medium of Instruction' },
            { icon: Building2, value: '28111709105', label: 'UDISE+ Code' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <Icon className="mb-2 h-7 w-7 text-indigo-600" />
              <span className="text-2xl font-bold text-slate-900">{value}</span>
              <span className="text-sm text-slate-500">{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-slate-900">Academic Programs</h2>
            <p className="mt-1 text-slate-600">Structured learning pathways from Early Years to Grade 12</p>
          </div>
          <Link to="/academics" className="text-sm font-semibold text-indigo-600 hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <div key={p._id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {p.level}
              </span>
              <h3 className="mt-3 text-lg font-bold text-slate-900">{p.title}</h3>
              <p className="mt-1 text-xs font-medium text-slate-500">{p.ageGroup}</p>
              <p className="mt-3 text-sm text-slate-600 line-clamp-3">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-100 py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <Bell className="h-5 w-5 text-indigo-600" /> Latest Notices
              </h2>
              <Link to="/notices" className="text-xs font-semibold text-indigo-600 hover:underline">
                All Notices
              </Link>
            </div>
            <div className="space-y-3">
              {notices.map((n) => (
                <div key={n._id} className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-indigo-600">{n.category}</span>
                    <span className="text-xs text-slate-400">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="mt-1 font-semibold text-slate-900">{n.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 line-clamp-2">{n.content}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
                <Calendar className="h-5 w-5 text-indigo-600" /> Upcoming Events
              </h2>
              <Link to="/notices" className="text-xs font-semibold text-indigo-600 hover:underline">
                All Events
              </Link>
            </div>
            <div className="space-y-3">
              {events.map((ev) => (
                <div key={ev._id} className="rounded-xl bg-slate-50 p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-600">{ev.category}</span>
                    <span className="text-xs text-slate-500">
                      {new Date(ev.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="mt-1 font-semibold text-slate-900">{ev.title}</h3>
                  <p className="mt-1 text-xs text-slate-500">{ev.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

