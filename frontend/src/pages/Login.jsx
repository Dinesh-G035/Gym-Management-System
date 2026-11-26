import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiActivity } from 'react-icons/fi';
import PublicLayout from '../components/layout/PublicLayout';


const Login = () => {
  const [tab, setTab] = useState('admin'); // 'admin', 'member-login', 'member-register'
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');
  const [memberEmail, setMemberEmail] = useState('');
  const [memberPassword, setMemberPassword] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { loginAdmin, loginMember, registerMember } = useAuth();
  const navigate = useNavigate();

  const handleAdminSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const result = await loginAdmin(adminUsername, adminPassword);
      if (result.success) {
        navigate('/admin', { replace: true });
      } else {
        setError(result.message || 'Invalid admin credentials');
      }
    } catch (err) {
      setError('Connection error. Is the backend server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleMemberLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      if (!memberEmail || !memberPassword) {
        setError('Please enter both email and password');
        setLoading(false);
        return;
      }

      const result = await loginMember(memberEmail, memberPassword);
      if (result.success) {
        navigate('/publiclayout', { replace: true });
      } else {
        setError(result.message || 'Invalid credentials');
      }
    } catch (err) {
      setError('Connection error. Is the backend server running?');
    } finally {
      setLoading(false);
    }
  };

  const handleMemberRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      if (!registerEmail || !registerPassword || !registerConfirmPassword) {
        setError('Please fill in all fields');
        setLoading(false);
        return;
      }

      if (registerPassword !== registerConfirmPassword) {
        setError('Passwords do not match');
        setLoading(false);
        return;
      }

      if (registerPassword.length < 6) {
        setError('Password must be at least 6 characters');
        setLoading(false);
        return;
      }

      const result = await registerMember(registerEmail, registerPassword, registerConfirmPassword);
      if (result.success) {
        navigate('/publiclayout', { replace: true });
      } else {
        setError(result.message || 'Registration failed');
      }
    } catch (err) {
      setError('Connection error. Is the backend server running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-surface-50 via-white to-primary-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-xl border border-surface-200 overflow-hidden">
          <div className="bg-gradient-to-br from-primary-600 to-primary-800 p-8 text-center">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mx-auto flex items-center justify-center mb-4">
              <FiActivity className="text-white text-3xl" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-2">FitManage System</h1>
            <p className="text-primary-200 text-sm">Sign in to your account</p>
          </div>
          
          <div className="p-8">
            {/* Tab Navigation */}
            <div className="flex gap-2 mb-6 bg-surface-100 p-1 rounded-lg flex-wrap">
              <button
                onClick={() => {
                  setTab('admin');
                  setError('');
                }}
                className={`flex-1 py-2 px-2 rounded-md font-medium transition text-sm ${
                  tab === 'admin'
                    ? 'bg-primary-600 text-white'
                    : 'text-surface-700 hover:bg-surface-200'
                }`}
              >
                Admin
              </button>
              <button
                onClick={() => {
                  setTab('member-login');
                  setError('');
                }}
                className={`flex-1 py-2 px-2 rounded-md font-medium transition text-sm ${
                  tab === 'member-login'
                    ? 'bg-primary-600 text-white'
                    : 'text-surface-700 hover:bg-surface-200'
                }`}
              >
                Login
              </button>
              <button
                onClick={() => {
                  setTab('member-register');
                  setError('');
                }}
                className={`flex-1 py-2 px-2 rounded-md font-medium transition text-sm ${
                  tab === 'member-register'
                    ? 'bg-primary-600 text-white'
                    : 'text-surface-700 hover:bg-surface-200'
                }`}
              >
                Register
              </button>
            </div>

            {error && (
              <div className="mb-6 p-3 bg-danger-50 text-danger-600 border border-danger-200 rounded-lg text-sm text-center">
                {error}
              </div>
            )}
            
            {/* Admin Login Form */}
            {tab === 'admin' && (
              <form onSubmit={handleAdminSubmit} className="space-y-5">
                <div>
                  <label className="label">Email / Username</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="admin email"
                    value={adminUsername}
                    onChange={(e) => setAdminUsername(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Enter your password"
                    value={adminPassword}
                    onChange={(e) => setAdminPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-surface-300 text-primary-600 focus:ring-primary-500" disabled={loading} />
                    <span className="text-sm text-surface-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Forgot password?</a>
                </div>
                
                <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In to Admin Panel'}
                </button>
              </form>
            )}

            {/* Member Login Form */}
            {tab === 'member-login' && (
              <form onSubmit={handleMemberLoginSubmit} className="space-y-5">
                <div>
                  <label className="label">Username</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Enter your username"
                    value={memberEmail}
                    onChange={(e) => setMemberEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Enter your password"
                    value={memberPassword}
                    onChange={(e) => setMemberPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" className="rounded border-surface-300 text-primary-600 focus:ring-primary-500" disabled={loading} />
                    <span className="text-sm text-surface-600">Remember me</span>
                  </label>
                  <a href="#" className="text-sm font-medium text-primary-600 hover:text-primary-700">Forgot password?</a>
                </div>
                
                <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
                  {loading ? 'Signing in...' : 'Sign In to My Account'}
                </button>
              </form>
            )}

            {/* Member Register Form */}
            {tab === 'member-register' && (
              <form onSubmit={handleMemberRegisterSubmit} className="space-y-5">
                <div>
                  <label className="label">Username</label>
                  <input
                    type="text"
                    className="input"
                    placeholder="Choose a username (min 3 characters)"
                    value={registerEmail}
                    onChange={(e) => setRegisterEmail(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                
                <div>
                  <label className="label">Password</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="At least 6 characters"
                    value={registerPassword}
                    onChange={(e) => setRegisterPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="label">Confirm Password</label>
                  <input
                    type="password"
                    className="input"
                    placeholder="Re-enter your password"
                    value={registerConfirmPassword}
                    onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                    required
                    disabled={loading}
                  />
                </div>
                
                <button type="submit" className="btn-primary w-full py-3" disabled={loading}>
                  {loading ? 'Creating Account...' : 'Create Account'}
                </button>
              </form>
            )}
          </div>
          
          <div className="bg-surface-50 p-4 border-t border-surface-200 text-center text-xs text-surface-500">
            {tab === 'admin' ? (
              <>
                Admin credentials will be set up by your system administrator
              </>
            ) : tab === 'member-login' ? (
              <>
                Don't have an account? Click on <span className="font-semibold">Register</span> tab
              </>
            ) : (
              <>
                Already have an account? Click on <span className="font-semibold">Login</span> tab
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;

