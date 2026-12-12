import { useEffect, useState } from 'react';
import api from '../api/axios';
import LoadingSpinner from '../components/LoadingSpinner';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [tab, setTab] = useState('admissions');
  const [admissions, setAdmissions] = useState([]);
  const [notices, setNotices] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [noticeForm, setNoticeForm] = useState({ title: '', content: '', category: 'General' });

  const loadAll = async () => {
    setLoading(true);
    try {
      const [aRes, nRes, iRes] = await Promise.all([
        api.get('/school/admissions'),
        api.get('/school/notices'),
        api.get('/school/inquiries'),
      ]);
      setAdmissions(aRes.data.data);
      setNotices(nRes.data.data);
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

  const deleteNotice = async (id) => {
    try {
      await api.delete(`/school/notices/${id}`);
      toast.success('Notice deleted');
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

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">School Admin Portal</h1>
          <p className="text-sm text-slate-500">Manage admissions, notices, and parent inquiries</p>
        </div>
        <div className="flex gap-2">
          {['admissions', 'notices', 'inquiries'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize ${
                tab === t ? 'bg-indigo-600 text-white' : 'bg-white border border-slate-200 text-slate-700'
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
            <p className="text-slate-500">No admission applications yet.</p>
          ) : (
            admissions.map((a) => (
              <div key={a._id} className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <div>
                  <h3 className="font-bold text-slate-900">
                    {a.studentName} ({a.gradeApplying})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Parent: {a.parentName} • {a.email} • {a.phone}
                  </p>
                  <span className="mt-1 inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold">
                    {a.status}
                  </span>
                </div>
                {a.status === 'Pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => updateAdmission(a._id, 'Approved')}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => updateAdmission(a._id, 'Rejected')}
                      className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {tab === 'notices' && (
        <div className="space-y-6">
          <form onSubmit={createNotice} className="space-y-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="font-bold text-slate-900">Publish New Notice</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                required
                placeholder="Notice Title"
                value={noticeForm.title}
                onChange={(e) => setNoticeForm({ ...noticeForm, title: e.target.value })}
                className="sm:col-span-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <select
                value={noticeForm.category}
                onChange={(e) => setNoticeForm({ ...noticeForm, category: e.target.value })}
                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
              >
                {['General', 'Academic', 'Exam', 'Holiday', 'Sports'].map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <textarea
              required
              rows={2}
              placeholder="Notice Content"
              value={noticeForm.content}
              onChange={(e) => setNoticeForm({ ...noticeForm, content: e.target.value })}
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Publish Notice
            </button>
          </form>

          <div className="space-y-3">
            {notices.map((n) => (
              <div key={n._id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <h3 className="font-bold text-slate-900">{n.title}</h3>
                  <p className="text-xs text-slate-500">{n.category} • {n.content}</p>
                </div>
                <button
                  onClick={() => deleteNotice(n._id)}
                  className="text-xs font-semibold text-rose-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'inquiries' && (
        <div className="space-y-3">
          {inquiries.length === 0 ? (
            <p className="text-slate-500">No inquiries yet.</p>
          ) : (
            inquiries.map((inq) => (
              <div key={inq._id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
                <div>
                  <h3 className="font-bold text-slate-900">{inq.subject}</h3>
                  <p className="text-xs text-slate-500">From: {inq.name} ({inq.email})</p>
                  <p className="mt-1 text-sm text-slate-600">{inq.message}</p>
                </div>
                {inq.status === 'New' ? (
                  <button
                    onClick={() => resolveInquiry(inq._id)}
                    className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    Mark Resolved
                  </button>
                ) : (
                  <span className="text-xs font-semibold text-emerald-600">Resolved</span>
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
