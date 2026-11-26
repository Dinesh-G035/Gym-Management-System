import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  FiLayout, 
  FiUsers, 
  FiCalendar, 
  FiActivity, 
  FiRepeat,
  FiLogOut,
  FiUser
} from 'react-icons/fi';

const Sidebar = () => {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  
  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: FiLayout },
    { name: 'Members', path: '/admin/members', icon: FiUsers },
    { name: 'Plans', path: '/admin/plans', icon: FiCalendar },
    { name: 'Trainers', path: '/admin/trainers', icon: FiActivity },
    { name: 'Renewals', path: '/admin/renewals', icon: FiRepeat },
    { name: 'Inquiries', path: '/admin/inquiries', icon: FiActivity },
    { name: 'Profile', path: '/admin/profile', icon: FiUser },
  ];

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-surface-900 border-r border-surface-800 flex flex-col z-40">
      <div className="h-16 flex items-center px-6 border-b border-surface-800">
        <Link to="/admin" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-primary-600 to-accent-500 flex items-center justify-center shadow-lg">
            <FiActivity className="text-white text-lg" />
          </div>
          <span className="text-white text-xl font-bold tracking-wide">FitManage</span>
        </Link>
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.path === '/admin' ? pathname === '/admin' || pathname === '/admin/' : pathname.startsWith(item.path);
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-primary-600/10 text-primary-400'
                  : 'text-surface-400 hover:text-surface-200 hover:bg-surface-800'
              }`}
            >
              <item.icon className={`text-lg ${isActive ? 'text-primary-400' : 'text-surface-500'}`} />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-surface-800">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-surface-400 hover:text-danger-400 hover:bg-danger-400/10 transition-colors"
        >
          <FiLogOut className="text-lg" />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;

