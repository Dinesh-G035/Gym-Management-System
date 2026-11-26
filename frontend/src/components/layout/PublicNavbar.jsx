import { Link, useLocation } from 'react-router-dom';
import { FiActivity, FiMenu, FiX, FiLogOut } from 'react-icons/fi';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';

const PublicNavbar = () => {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/publiclayout' },
    { name: 'Pricing', path: '/publiclayout/pricing' },
    { name: 'Trainers', path: '/publiclayout/trainers' },
    { name: 'Contact', path: '/publiclayout/contact' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/publiclayout" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-accent-400 flex items-center justify-center shadow-lg shadow-primary-600/30">
                <FiActivity className="text-white text-xl" />
              </div>
              <span className="text-white text-2xl font-black tracking-widest uppercase">Titan<span className="text-primary-500">Fit</span></span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-sm font-semibold uppercase tracking-wider transition-colors hover:text-primary-400 ${
                  pathname === link.path ? 'text-primary-500' : 'text-slate-300'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <span className="text-slate-300 text-sm">
                  {user?.role === 'Admin' ? '👤 Admin' : '👤 ' + (user?.username)}
                </span>
                {user?.role === 'Admin' && (
                  <Link to="/admin" className="text-sm font-semibold uppercase tracking-wider text-primary-400 hover:text-primary-300">
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={logout}
                  className="ml-4 px-6 py-2.5 rounded-full bg-red-600 text-white font-bold tracking-wide hover:shadow-lg hover:shadow-red-600/40 transition-all transform hover:-translate-y-0.5 flex items-center gap-2"
                >
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/" className="text-sm font-semibold uppercase tracking-wider text-primary-400 hover:text-primary-300">
                  Login
                </Link>
                <Link to="/" className="ml-4 px-6 py-2.5 rounded-full bg-gradient-to-r from-primary-600 to-primary-400 text-white font-bold tracking-wide hover:shadow-lg hover:shadow-primary-600/40 transition-all transform hover:-translate-y-0.5">
                  JOIN NOW
                </Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setMobileOpen(!mobileOpen)} className="text-slate-300 hover:text-white">
              {mobileOpen ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  pathname === link.path ? 'bg-primary-500/10 text-primary-500' : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                {link.name}
              </Link>
            ))}
            {isAuthenticated ? (
              <>
                <div className="px-3 py-2 text-slate-300 text-sm">
                  {user?.role === 'Admin' ? '👤 Admin' : '👤 ' + (user?.username)}
                </div>
                {user?.role === 'Admin' && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-primary-400 hover:bg-slate-800"
                  >
                    Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="block w-full text-center mt-2 px-6 py-3 rounded-md bg-red-600 text-white font-bold items-center justify-center gap-2"
                >
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-md text-base font-medium text-primary-400 hover:bg-slate-800">
                  Login
                </Link>
                <Link to="/" onClick={() => setMobileOpen(false)} className="block w-full text-center mt-4 px-6 py-3 rounded-md bg-primary-600 text-white font-bold">
                  JOIN NOW
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default PublicNavbar;
