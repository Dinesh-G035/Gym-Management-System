import { useState, useEffect } from 'react';
import { api } from '../api/fetchClient';
import { FiMail, FiPhone, FiCalendar, FiClock, FiCheck } from 'react-icons/fi';

const Inquiries = () => {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchInquiries();
  }, []);

  const fetchInquiries = async () => {
    try {
      setLoading(true);
      const data = await api.get('/inquiries');
      setInquiries(data);
      setError('');
    } catch (err) {
      console.error(err);
      setError('Failed to load inquiries. Are you sure the backend endpoint is running?');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    try {
      const updated = await api.put(`/inquiries/${id}/status`, { status: newStatus });
      setInquiries(inquiries.map(inq => inq.id === id ? updated : inq));
    } catch (err) {
      console.error("Failed to update status", err);
      alert("Failed to update status");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900">Lead Inquiries</h1>
          <p className="text-surface-500 mt-1">Review contact requests and potential members from the public website.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-danger-50 text-danger-600 rounded-xl border border-danger-100 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-danger-500"></div>
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        </div>
      ) : inquiries.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm border border-surface-200 p-12 text-center">
          <div className="w-16 h-16 bg-surface-100 rounded-full flex items-center justify-center mx-auto mb-4 text-surface-400">
             <FiMail className="text-2xl" />
          </div>
          <h3 className="text-lg font-medium text-surface-900 mb-1">No inquiries yet</h3>
          <p className="text-surface-500">When potential members fill out the contact form on your website, they will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-cols-3 gap-6">
          {inquiries.map((inq) => (
            <div key={inq.id} className="bg-white rounded-2xl shadow-sm border border-surface-200 overflow-hidden flex flex-col transition-shadow hover:shadow-md">
              <div className="p-5 border-b border-surface-100 flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-surface-900 text-lg flex items-center gap-2">
                    {inq.name}
                    {inq.status === 'NEW' && (
                      <span className="w-2 h-2 rounded-full bg-danger-500 animate-pulse"></span>
                    )}
                  </h3>
                  <div className="flex items-center gap-2 text-surface-500 text-sm mt-1">
                    <span className="px-2 py-0.5 rounded bg-surface-100 text-xs font-medium text-surface-600 uppercase tracking-wider">{inq.interest}</span>
                  </div>
                </div>
                <div className="relative group">
                  <select 
                    value={inq.status} 
                    onChange={(e) => handleStatusChange(inq.id, e.target.value)}
                    className={`text-xs font-bold px-3 py-1.5 rounded-full border-0 outline-none appearance-none cursor-pointer transition-colors ${
                      inq.status === 'NEW' ? 'bg-danger-100 text-danger-700' :
                      inq.status === 'CONTACTED' ? 'bg-warning-100 text-warning-700' :
                      'bg-success-100 text-success-700'
                    }`}
                  >
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="RESOLVED">Resolved</option>
                  </select>
                </div>
              </div>
              
              <div className="p-5 flex-1">
                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-3 text-sm text-surface-600">
                    <FiMail className="text-surface-400" />
                    <a href={`mailto:${inq.email}`} className="hover:text-primary-600 transition-colors">{inq.email || 'N/A'}</a>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-surface-600">
                    <FiPhone className="text-surface-400" />
                    <a href={`tel:${inq.phone}`} className="hover:text-primary-600 transition-colors">{inq.phone}</a>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-surface-500">
                    <FiClock className="text-surface-400" />
                    <span>{formatDate(inq.dateSubmitted)}</span>
                  </div>
                </div>
                
                <div className="bg-surface-50 p-4 rounded-xl text-sm text-surface-700 border border-surface-100 min-h-[80px]">
                  {inq.message ? `"${inq.message}"` : <span className="text-surface-400 italic">No message provided.</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Inquiries;
