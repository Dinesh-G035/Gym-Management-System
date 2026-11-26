
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiEdit2, FiLogOut, FiUser, FiMail, FiShield } from 'react-icons/fi';
import { Card } from '../components/ui';
import { getInitials } from '../utils/helpers';

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || '',
    name: user?.name || '',
    role: user?.role || ''
  });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = () => {
    // For demo purposes, just save to localStorage
    // In production, this would call an API endpoint
    const updatedUser = {
      ...user,
      username: formData.username,
      name: formData.name
    };
    localStorage.setItem('gym_user', JSON.stringify(updatedUser));
    setMessage('Profile updated successfully!');
    setIsEditing(false);
    setTimeout(() => setMessage(''), 3000);
  };

  const handleCancel = () => {
    setFormData({
      username: user?.username || '',
      name: user?.name || '',
      role: user?.role || ''
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/', { replace: true });
    }
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="page-header">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-surface-900">Admin Profile</h1>
            <p className="text-surface-600 mt-2">Manage your account information</p>
          </div>
          {/* <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white font-bold text-xl ring-4 ring-primary-100 shadow-lg">
            {getInitials(user?.name || user?.username || 'Admin')}
          </div> */}
        </div>
      </div>

      {/* Success Message */}
      {message && (
        <div className="p-4 rounded-lg bg-green-50 border border-green-200 text-green-700 text-sm">
          ✓ {message}
        </div>
      )}

      {/* Profile Card */}
      <Card className="p-8">
        <div className="space-y-6">
          {/* Username Field */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-surface-700">
              <FiUser className="text-primary-600" /> Username
            </label>
            {isEditing ? (
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="input w-full"
                placeholder="Enter username"
              />
            ) : (
              <div className="w-full px-4 py-3 rounded-lg bg-surface-50 text-surface-900 font-medium border border-surface-200">
                {formData.username}
              </div>
            )}
          </div>

          {/* Full Name Field */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-surface-700">
              <FiMail className="text-primary-600" /> Full Name
            </label>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="input w-full"
                placeholder="Enter full name"
              />
            ) : (
              <div className="w-full px-4 py-3 rounded-lg bg-surface-50 text-surface-900 font-medium border border-surface-200">
                {formData.name || 'Admin User'}
              </div>
            )}
          </div>

          {/* Role Field (Read-only) */}
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-semibold text-surface-700">
              <FiShield className="text-primary-600" /> Role
            </label>
            <div className="w-full px-4 py-3 rounded-lg bg-primary-50 text-primary-900 font-medium border border-primary-200">
              {formData.role}
            </div>
            {/* <p className="text-xs text-surface-500">Role cannot be changed</p> */}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-6 border-t border-surface-200">
            {!isEditing ? (
              <>
                <button
                  onClick={() => setIsEditing(true)}
                  className="btn-primary flex items-center gap-2 flex-1"
                >
                  <FiEdit2 /> Edit Profile
                </button>
                <button
                  onClick={handleLogout}
                  className="btn-danger flex items-center gap-2 flex-1"
                >
                  <FiLogOut /> Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  className="btn-primary flex-1"
                >
                  Save Changes
                </button>
                <button
                  onClick={handleCancel}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </Card>

      {/* Account Info Card */}
      {/* <Card className="p-6 bg-surface-50">
        <h3 className="font-semibold text-surface-900 mb-4">Account Information</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-surface-600">Admin ID</p>
            <p className="font-medium text-surface-900">{user?.userId || 'N/A'}</p>
          </div>
          <div>
            <p className="text-surface-600">Status</p>
            <p className="font-medium text-green-600">Active</p>
          </div>
        </div>
      </Card> */}
    </div>
  );
};

export default Profile;

