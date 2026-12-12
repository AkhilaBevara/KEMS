import { useEffect, useState } from 'react';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [tab, setTab] = useState('admissions');
  const [admissions, setAdmissions] = useState([]);
  const [notices, setNotices] = useState([]);
  const [faculty, setFaculty] = useState([]);
  const [events, setEvents] = useState([]);
  const [programs, setPrograms] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [noticeForm, setNoticeForm] = useState({ title: '', content: '', category: 'General' });
  const [facultyForm, setFacultyForm] = useState({
    name: '',
    designation: '',
    department: 'Science',
    qualification: '',
    experienceYears: 1,
    bio: '',
  });
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    category: 'Academic',
    date: '',
    location: 'KERALA E.M SCHOOL Campus',
  });
  const [programForm, setProgramForm] = useState({
    title: '',
    level: 'Primary',
    ageGroup: '',
    description: '',
    tuitionFee: 12000,
  });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [aRes, nRes, fRes, eRes, pRes, iRes] = await Promise.all([
        api.get('/school/admissions'),
        api.get('/school/notices'),
        api.get('/school/faculty'),
        api.get('/school/events'),
        api.get('/school/programs'),
        api.get('/school/inquiries'),
      ]);
      setAdmissions(aRes.data.data);
      setNotices(nRes.data.data);
      setFaculty(fRes.data.data);
      setEvents(eRes.data.data);
      setPrograms(pRes.data.data);
      setInquiries(iRes.data.data);
    } catch {
      toast.error('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const updateAdmission = async (id, status) => {
    try {
      await api.patch(`/school/admissions/${id}`, { status });
      toast.success(`Application ${status}`);
      loadAll();
    } catch {
      toast.error('Update failed');
    }
  };

  const createNotice = async (e) => {
    e.preventDefault();
    try {
      await api.post('/school/notices', noticeForm);
      toast.success('Notice published');
      setNoticeForm({ title: '', content: '', category: 'General' });
      loadAll();
    } catch {
      toast.error('Failed to publish notice');
    }
  };

  const createFaculty = async (e) => {
    e.preventDefault();
    try {
      await api.post('/school/faculty', facultyForm);
      toast.success('Faculty member added');
      setFacultyForm({ name: '', designation: '', department: 'Science', qualification: '', experienceYears: 1, bio: '' });
      loadAll();
    } catch {
      toast.error('Failed to add faculty');
    }
  };

  const createEvent = async (e) => {
    e.preventDefault();
    try {
      await api.post('/school/events', eventForm);
      toast.success('Event added');
      setEventForm({ title: '', description: '', category: 'Academic', date: '', location: 'KERALA E.M SCHOOL Campus' });
      loadAll();
    } catch {
      toast.error('Failed to add event');
    }
  };

  const createProgram = async (e) => {
    e.preventDefault();
    try {
      await api.post('/school/programs', programForm);
      toast.success('Program added');
      setProgramForm({ title: '', level: 'Primary', ageGroup: '', description: '', tuitionFee: 12000 });
      loadAll();
    } catch {
      toast.error('Failed to add program');
    }
  };

  const handleDelete = async (endpoint, id, label) => {
    try {
      await api.delete(`/school/${endpoint}/${id}`);
      toast.success(`${label} deleted`);
      loadAll();
    } catch {
      toast.error('Delete failed');
    }
  };

  const resolveInquiry = async (id) => {
    try {
      await api.patch(`/school/inquiries/${id}/resolve`);
      toast.success('Inquiry marked resolved');
      loadAll();
    } catch {
      toast.error('Update failed');
    }
  };

  if (loading) return <LoadingSpinner />;

  const tabs = ['admissions', 'faculty', 'events', 'notices', 'programs', 'inquiries'];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#1B2A4A]">KERALA E.M SCHOOL — Admin Portal</h1>
          <p className="text-sm text-[#1B2A4A]/60">Full control over admissions, faculty, events, notices, programs & inquiries</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-xl px-4 py-2 text-sm font-semibold capitalize transition ${
                tab === t
                  ? 'bg-[#8B1E24] text-white shadow-sm'
                  : 'glass-card text-[#1B2A4A] hover:bg-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {tab === 'admissions' && (
        <div className="space-y-4">
          {admissions.length === 0 ? (
            <p className="text-[#1B2A4A]/60">No admission applications yet.</p>
          ) : (
            admissions.map((a) => (
              <div key={a._id} className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5">
                <div>
                  <h3 className="font-bold text-[#1B2A4A]">{a.studentName} ({a.gradeApplying})</h3>
                  <p className="text-xs text-[#1B2A4A]/60">Parent: {a.parentName} • {a.email} • {a.phone}</p>
                  <span className="mt-1 inline-block rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold">{a.status}</span>
                </div>
                {a.status === 'Pending' && (
                  <div className="flex gap-2">
                    <button onClick={() => updateAdmission(a._id, 'Approved')} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">Approve</button>
                    <button onClick={() => updateAdmission(a._id, 'Rejected')} className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white">Reject</button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'faculty' && (
        <div className="space-y-6">
          <form onSubmit={createFaculty} className="glass-card grid gap-3 rounded-2xl p-5 sm:grid-cols-3">
            <input required placeholder="Faculty Name" value={facultyForm.name} onChange={(e) => setFacultyForm({ ...facultyForm, name: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <input required placeholder="Designation" value={facultyForm.designation} onChange={(e) => setFacultyForm({ ...facultyForm, designation: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <select value={facultyForm.department} onChange={(e) => setFacultyForm({ ...facultyForm, department: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm">
              {['Science', 'Mathematics', 'Humanities', 'Sports'].map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
            <input required placeholder="Qualification (e.g. M.Sc., B.Ed.)" value={facultyForm.qualification} onChange={(e) => setFacultyForm({ ...facultyForm, qualification: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <input type="number" min={0} placeholder="Experience (years)" value={facultyForm.experienceYears} onChange={(e) => setFacultyForm({ ...facultyForm, experienceYears: Number(e.target.value) })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <button type="submit" className="rounded-xl bg-[#8B1E24] px-4 py-2 text-sm font-semibold text-white">Add Faculty</button>
          </form>
          <div className="grid gap-4 sm:grid-cols-2">
            {faculty.map((f) => (
              <div key={f._id} className="glass-card flex items-center justify-between rounded-2xl p-4">
                <div>
                  <h3 className="font-bold text-[#1B2A4A]">{f.name}</h3>
                  <p className="text-xs text-[#1B2A4A]/60">{f.designation} • {f.department} • {f.qualification}</p>
                </div>
                <button onClick={() => handleDelete('faculty', f._id, 'Faculty')} className="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'events' && (
        <div className="space-y-6">
          <form onSubmit={createEvent} className="glass-card grid gap-3 rounded-2xl p-5 sm:grid-cols-2">
            <input required placeholder="Event Title" value={eventForm.title} onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <select value={eventForm.category} onChange={(e) => setEventForm({ ...eventForm, category: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm">
              {['Academic', 'Cultural', 'Sports', 'Science', 'Community'].map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input type="date" required value={eventForm.date} onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <input required placeholder="Location" value={eventForm.location} onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <textarea required placeholder="Event Description" value={eventForm.description} onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })} className="sm:col-span-2 rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <button type="submit" className="sm:col-span-2 rounded-xl bg-[#8B1E24] py-2 text-sm font-semibold text-white">Add Event</button>
          </form>
          <div className="space-y-3">
            {events.map((ev) => (
              <div key={ev._id} className="glass-card flex items-center justify-between rounded-2xl p-4">
                <div>
                  <h3 className="font-bold text-[#1B2A4A]">{ev.title}</h3>
                  <p className="text-xs text-[#1B2A4A]/60">{ev.category} • {new Date(ev.date).toLocaleDateString()} • {ev.location}</p>
                </div>
                <button onClick={() => handleDelete('events', ev._id, 'Event')} className="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'notices' && (
        <div className="space-y-6">
          <form onSubmit={createNotice} className="glass-card space-y-3 rounded-2xl p-5">
            <h2 className="font-bold text-[#1B2A4A]">Publish New Notice</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input required placeholder="Notice Title" value={noticeForm.title} onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })} className="sm:col-span-2 rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
              <select value={noticeForm.category} onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm">
                {['General', 'Academic', 'Exam', 'Holiday', 'Sports'].map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <textarea required rows={2} placeholder="Notice Content" value={noticeForm.content} onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })} className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <button type="submit" className="rounded-xl bg-[#8B1E24] px-4 py-2 text-sm font-semibold text-white">Publish Notice</button>
          </form>
          <div className="space-y-3">
            {notices.map((n) => (
              <div key={n._id} className="glass-card flex items-center justify-between rounded-2xl p-4">
                <div>
                  <h3 className="font-bold text-[#1B2A4A]">{n.title}</h3>
                  <p className="text-xs text-[#1B2A4A]/60">{n.category} • {n.content}</p>
                </div>
                <button onClick={() => handleDelete('notices', n._id, 'Notice')} className="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'programs' && (
        <div className="space-y-6">
          <form onSubmit={createProgram} className="glass-card grid gap-3 rounded-2xl p-5 sm:grid-cols-2">
            <input required placeholder="Program Title" value={programForm.title} onChange={(e) => setProgramForm({ ...programForm, title: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <select value={programForm.level} onChange={(e) => setProgramForm({ ...programForm, level: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm">
              {['Primary', 'Middle', 'High School'].map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
            <input required placeholder="Age Group (e.g. 6 - 10 Years)" value={programForm.ageGroup} onChange={(e) => setProgramForm({ ...programForm, ageGroup: e.target.value })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <input type="number" placeholder="Tuition Fee" value={programForm.tuitionFee} onChange={(e) => setProgramForm({ ...programForm, tuitionFee: Number(e.target.value) })} className="rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <textarea required placeholder="Description" value={programForm.description} onChange={(e) => setProgramForm({ ...programForm, description: e.target.value })} className="sm:col-span-2 rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm" />
            <button type="submit" className="sm:col-span-2 rounded-xl bg-[#8B1E24] py-2 text-sm font-semibold text-white">Add Program</button>
          </form>
          <div className="space-y-3">
            {programs.map((p) => (
              <div key={p._id} className="glass-card flex items-center justify-between rounded-2xl p-4">
                <div>
                  <h3 className="font-bold text-[#1B2A4A]">{p.title} ({p.level})</h3>
                  <p className="text-xs text-[#1B2A4A]/60">{p.ageGroup} • ₹{p.tuitionFee}/yr</p>
                </div>
                <button onClick={() => handleDelete('programs', p._id, 'Program')} className="text-xs font-semibold text-rose-600 hover:underline">Delete</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'inquiries' && (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <p className="text-[#1B2A4A]/60">No inquiries yet.</p>
          ) : (
            inquiries.map((inq) => (
              <div key={inq._id} className="glass-card flex items-center justify-between rounded-2xl p-4">
                <div>
                  <h3 className="font-bold text-[#1B2A4A]">{inq.subject}</h3>
                  <p className="text-xs text-[#1B2A4A]/60">From: {inq.name} ({inq.email})</p>
                  <p className="mt-1 text-sm text-[#1B2A4A]/80">{inq.message}</p>
                </div>
                {inq.status === 'New' ? (
                  <button onClick={() => resolveInquiry(inq._id)} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white">Mark Resolved</button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-700">Resolved</span>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
