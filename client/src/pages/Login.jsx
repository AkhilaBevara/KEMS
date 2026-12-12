import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}!`);
      if (user.role === 'admin') navigate('/admin');
      else navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-12">
      <div className="glass-card w-full max-w-md rounded-3xl p-8">
        <div className="mb-6 flex flex-col items-center text-center">
          <img
            src="/logo.jpg"
            alt="KERALA E.M SCHOOL"
            className="mb-3 h-16 w-16 rounded-full border border-[#8B1E24]/20 object-cover shadow-md"
          />
          <h1 className="text-2xl font-bold text-[#1B2A4A]">KERALA E.M SCHOOL Portal</h1>
          <p className="mt-1 text-sm text-[#1B2A4A]/60">Sign in with your Admin username or email</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            required
            placeholder="Username or Email (e.g. AkhilaBevara)"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm focus:border-[#8B1E24] focus:outline-none"
          />
          <input
            type="password"
            required
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full rounded-xl border border-slate-300 bg-white/80 px-3.5 py-2.5 text-sm focus:border-[#8B1E24] focus:outline-none"
          />
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-[#8B1E24] py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#70161B] disabled:opacity-50"
          >
            {submitting ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
