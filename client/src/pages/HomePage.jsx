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
        setPrograms(pRes.data.data.slice(0, 3));
      })
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero Section with Logo Watermark Behind Text */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#8B1E24] via-[#6E1419] to-[#1B2A4A] py-24 text-white lg:py-32">
        {/* Low-opacity School Logo Watermark */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <img
            src="/logo.jpg"
            alt=""
            className="h-[420px] w-[420px] rounded-full object-contain opacity-15 blur-[0.5px]"
          />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4">
          <div className="mx-auto max-w-3xl text-center space-y-6">
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#FAF6F0] backdrop-blur-md">
              Admissions Open 2026–2027 • Grades 1–10
            </span>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              KERALA E.M SCHOOL
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-[#FAF6F0]/90 leading-relaxed">
              A co-educational English-medium school in Rottavalasa, Srikakulam, nurturing young minds since 2008 with strong values, discipline, and academic excellence.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-3">
              <Link
                to="/admissions"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#FAF6F0] px-7 py-3.5 text-sm font-bold text-[#8B1E24] shadow-lg transition hover:bg-white"
              >
                Apply for Admission <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/academics"
                className="inline-flex items-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Explore Academics
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Glassmorphism Stats */}
      <section className="relative z-20 mx-auto -mt-8 max-w-6xl px-4">
        <div className="glass-card grid grid-cols-2 gap-6 rounded-3xl p-6 text-center lg:grid-cols-4">
          {[
            { icon: Users, value: 'Est. 2008', label: 'Trusted Legacy' },
            { icon: BookOpen, value: 'Grades 1–10', label: 'AP State Board' },
            { icon: Award, value: 'English', label: 'Medium of Instruction' },
            { icon: Building2, value: '28111709105', label: 'UDISE+ Code' },
          ].map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center">
              <Icon className="mb-2 h-6 w-6 text-[#8B1E24]" />
              <span className="text-xl font-bold text-[#1B2A4A]">{value}</span>
              <span className="text-xs font-medium text-[#1B2A4A]/60">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Academic Programs */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-[#1B2A4A]">Academic Programs</h2>
            <p className="mt-1 text-[#1B2A4A]/70">Structured learning from Primary to High School (SSC)</p>
          </div>
          <Link to="/academics" className="text-sm font-semibold text-[#8B1E24] hover:underline">
            View all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <div key={p._id} className="glass-card rounded-3xl p-6 transition hover:-translate-y-1">
              <span className="rounded-full bg-[#8B1E24]/10 px-3 py-1 text-xs font-semibold text-[#8B1E24]">
                {p.level}
              </span>
              <h3 className="mt-3 text-lg font-bold text-[#1B2A4A]">{p.title}</h3>
              <p className="mt-1 text-xs font-medium text-[#1B2A4A]/60">{p.ageGroup}</p>
              <p className="mt-3 text-sm text-[#1B2A4A]/80 line-clamp-3">{p.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Notices & Upcoming Events */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="glass-card rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#1B2A4A]">
                <Bell className="h-5 w-5 text-[#8B1E24]" /> Latest Notices
              </h2>
              <Link to="/notices" className="text-xs font-semibold text-[#8B1E24] hover:underline">
                All Notices
              </Link>
            </div>
            <div className="space-y-3">
              {notices.map((n) => (
                <div key={n._id} className="rounded-2xl bg-white/70 p-4 border border-white/60">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#8B1E24]">{n.category}</span>
                    <span className="text-xs text-[#1B2A4A]/50">
                      {new Date(n.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="mt-1 font-semibold text-[#1B2A4A]">{n.title}</h3>
                  <p className="mt-1 text-sm text-[#1B2A4A]/70 line-clamp-2">{n.content}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card rounded-3xl p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-bold text-[#1B2A4A]">
                <Calendar className="h-5 w-5 text-[#8B1E24]" /> Upcoming Events
              </h2>
              <Link to="/notices" className="text-xs font-semibold text-[#8B1E24] hover:underline">
                All Events
              </Link>
            </div>
            <div className="space-y-3">
              {events.map((ev) => (
                <div key={ev._id} className="rounded-2xl bg-white/70 p-4 border border-white/60">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-emerald-700">{ev.category}</span>
                    <span className="text-xs text-[#1B2A4A]/60">
                      {new Date(ev.date).toLocaleDateString()}
                    </span>
                  </div>
                  <h3 className="mt-1 font-semibold text-[#1B2A4A]">{ev.title}</h3>
                  <p className="mt-1 text-xs text-[#1B2A4A]/60">{ev.location}</p>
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
