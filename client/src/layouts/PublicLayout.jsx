import { useState } from 'react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, X, Phone, Mail, MapPin } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/academics', label: 'Academics' },
  { to: '/faculty', label: 'Faculty' },
  { to: '/admissions', label: 'Admissions' },
  { to: '/notices', label: 'Notices & Events' },
  { to: '/contact', label: 'Contact' },
];

const PublicLayout = () => {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF6F0] text-[#1B2A4A]">
      {/* Top Info Bar - Deep Navy */}
      <div className="bg-[#1B2A4A] px-4 py-2 text-xs text-[#FAF6F0]/90">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1">
              <Phone className="h-3.5 w-3.5 text-[#E8B4B8]" /> +91 91772 99735
            </span>
            <span className="inline-flex items-center gap-1">
              <Mail className="h-3.5 w-3.5 text-[#E8B4B8]" /> KeralaEnglishSchool2012@gmail.com
            </span>
          </div>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-[#E8B4B8]" /> Rottavalasa, Sarubujjili, Srikakulam, AP – 532190
          </span>
        </div>
      </div>

      {/* Apple Glassmorphism Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/60 bg-white/75 backdrop-blur-xl shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="KERALA E.M SCHOOL Logo"
              className="h-11 w-11 rounded-full border border-[#8B1E24]/20 object-cover shadow-sm"
            />
            <div>
              <span className="block text-lg font-extrabold leading-tight tracking-tight text-[#8B1E24]">
                KERALA E.M SCHOOL
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#1B2A4A]/70">
                Enter to Learn • Knowledge is Power
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-6 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `text-sm font-semibold transition ${
                    isActive ? 'text-[#8B1E24]' : 'text-[#1B2A4A]/80 hover:text-[#8B1E24]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    to="/admin"
                    className="rounded-xl bg-[#8B1E24] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#70161B]"
                  >
                    Admin Portal
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="rounded-xl border border-[#1B2A4A]/20 bg-white/80 px-4 py-2 text-sm font-medium text-[#1B2A4A] hover:bg-white"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="rounded-xl bg-[#8B1E24] px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-[#70161B]"
              >
                Portal Login
              </Link>
            )}
          </div>

          <button
            className="rounded-lg p-2 text-[#1B2A4A] hover:bg-white/60 lg:hidden"
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="border-t border-white/50 bg-white/90 px-4 py-4 backdrop-blur-xl lg:hidden">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2 text-sm font-semibold ${
                      isActive ? 'bg-[#8B1E24]/10 text-[#8B1E24]' : 'text-[#1B2A4A]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to={user?.role === 'admin' ? '/admin' : '/login'}
                onClick={() => setOpen(false)}
                className="rounded-xl bg-[#8B1E24] px-3 py-2 text-center text-sm font-semibold text-white"
              >
                {user?.role === 'admin' ? 'Admin Portal' : 'Portal Login'}
              </Link>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#1B2A4A] text-[#FAF6F0]/80">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5 text-white">
              <img src="/logo.jpg" alt="KEMS Logo" className="h-9 w-9 rounded-full object-cover" />
              <span className="text-lg font-bold">KERALA E.M SCHOOL</span>
            </div>
            <p className="mt-3 text-sm text-[#FAF6F0]/70">
              Co-educational English-medium private school (Grades 1–10) affiliated with the Andhra Pradesh State Board. Est. 2008 • UDISE+ 28111709105.
            </p>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">About Us</Link></li>
              <li><Link to="/academics" className="hover:text-white">Academics</Link></li>
              <li><Link to="/admissions" className="hover:text-white">Admissions</Link></li>
              <li><Link to="/faculty" className="hover:text-white">Faculty</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Campus</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/notices" className="hover:text-white">Notices & Events</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact Us</Link></li>
              <li><Link to="/login" className="hover:text-white">Portal Login</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Contact</h4>
            <p className="text-sm text-[#FAF6F0]/70">Rottavalasa Main Road, Sarubujjili, Srikakulam, AP – 532190</p>
            <p className="mt-1 text-sm text-[#FAF6F0]/70">KeralaEnglishSchool2012@gmail.com</p>
            <p className="mt-1 text-sm text-[#FAF6F0]/70">+91 91772 99735</p>
            <p className="mt-1 text-xs text-[#FAF6F0]/50">Mon – Sat: 9:00 AM – 5:00 PM (Sun Closed)</p>
          </div>
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-[#FAF6F0]/50">
          © {new Date().getFullYear()} KERALA E.M SCHOOL. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
