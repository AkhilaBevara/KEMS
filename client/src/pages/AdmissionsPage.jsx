import { useState } from 'react';
import api from '../api/axios';
import toast from 'react-hot-toast';

const AdmissionsPage = () => {
  const [form, setForm] = useState({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gradeApplying: 'Grade 1',
    previousSchool: '',
    address: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitted(false);
    try {
      await api.post('/school/admissions', form);
      toast.success('Admission application submitted successfully!');
      setSubmitted(true);
      setForm({
        studentName: '',
        parentName: '',
        email: '',
        phone: '',
        dateOfBirth: '',
        gradeApplying: 'Grade 1',
        previousSchool: '',
        address: '',
      });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Submission failed. Please check all fields.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-14">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-[#1B2A4A]">Admissions 2026–2027</h1>
        <p className="mt-2 text-[#1B2A4A]/70">
          Apply online for Grades 1–10 at KERALA E.M SCHOOL, Rottavalasa.
        </p>
      </div>

      {submitted && (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-center text-sm font-semibold text-emerald-800">
          Thank you! Your admission application has been received. Our office will contact you shortly.
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="glass-card space-y-4 rounded-3xl p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Student Full Name</label>
            <input
              required
              value={form.studentName}
              onChange={(e) => setForm({ ...form, studentName: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Parent / Guardian Name</label>
            <input
              required
              value={form.parentName}
              onChange={(e) => setForm({ ...form, parentName: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Phone</label>
            <input
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Date of Birth</label>
            <input
              type="date"
              required
              value={form.dateOfBirth}
              onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Grade Applying For</label>
            <select
              value={form.gradeApplying}
              onChange={(e) => setForm({ ...form, gradeApplying: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
            >
              {Array.from({ length: 10 }, (_, i) => `Grade ${i + 1}`).map((g) => (
                <option key={g} value={g}>{g}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Previous School (if any)</label>
            <input
              value={form.previousSchool}
              onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
              className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-xs font-semibold text-[#1B2A4A]/70">Residential Address</label>
          <textarea
            required
            rows={2}
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-xl border border-slate-300 bg-white/80 px-3 py-2 text-sm"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-[#8B1E24] py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#70161B] disabled:opacity-50"
        >
          {submitting ? 'Submitting...' : 'Submit Admission Application'}
        </button>
      </form>
    </div>
  );
};

export default AdmissionsPage;
