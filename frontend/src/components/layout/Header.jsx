import { useAuth } from '../../context/AuthContext';
import { getInitials } from '../../utils/helpers';
import { FiBell, FiSearch } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';
const Header = () => {
  const { user } = useAuth();
  const navigate=useNavigate();

  return (
    <header className="h-16 bg-white/80 backdrop-blur-md border-b border-surface-200 sticky top-0 z-30 px-6 flex items-center justify-between shadow-sm">
      <div className="flex-1 max-w-xl">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400 text-lg" />
          <input 
            type="text" 
            placeholder="Search members, plans..." 
            className="w-full pl-10 pr-4 py-2 border-none bg-surface-100/50 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-5 pl-4">
        <button className="relative p-2 text-surface-500 hover:text-surface-700 transition-colors">
          <FiBell className="text-xl" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger-500 border-2 border-white"></span>
        </button>
        
        <div className="h-8 w-px bg-surface-200"></div>

        <div className="flex items-center gap-3">
          <div className="text-right sm:block hidden">
            <p className="text-sm font-medium text-surface-900 leading-tight" >{user?.name || 'Admin User'}</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-semibold border-2 border-white shadow-sm ring-1 ring-surface-200">
            <button  onClick={()=>navigate('/admin/profile')}>{getInitials(user?.name || 'Admin User')}</button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

