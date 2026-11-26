import { useState, useEffect } from 'react';
import { dashboardApi } from '../api/services';
import { Card, StatsCard, Badge } from '../components/ui';
import { FiUsers, FiCalendar, FiActivity, FiDownload } from 'react-icons/fi';
import { FiAlertCircle } from 'react-icons/fi';
import { formatDate, formatCurrency, getInitials } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await dashboardApi.getStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to load dashboard stats", error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  // Use dummy stats if backend is not available yet
  const displayStats = stats || {
    totalMembers: 0,
    activeMembers: 0,
    activePlans: 0,
    totalTrainers: 0,
    expiringThisMonth: 0,
    recentMembers: [],
    expiringMembers: []
  };

  const downloadReport = async () => {
    setDownloading(true);
    try {
      const reportData = {
        generatedAt: new Date().toLocaleString(),
        totalMembers: displayStats.totalMembers,
        activeMembers: displayStats.activeMembers,
        activePlans: displayStats.activePlans,
        totalTrainers: displayStats.totalTrainers,
        expiringThisMonth: displayStats.expiringThisMonth,
        recentMembers: displayStats.recentMembers,
        expiringMembers: displayStats.expiringMembers
      };

      // Convert to CSV format
      const csvContent = [
        ['GYM Dashboard Report'],
        ['Generated At', reportData.generatedAt],
        [],
        ['Overview Statistics'],
        ['Total Members', reportData.totalMembers],
        ['Active Members', reportData.activeMembers],
        ['Active Plans', reportData.activePlans],
        ['Total Trainers', reportData.totalTrainers],
        ['Expiring This Month', reportData.expiringThisMonth],
        [],
        ['Recent Registrations'],
        ['Member Name', 'Email', 'Plan', 'Join Date', 'Status'],
        ...reportData.recentMembers.map(m => [
          m.name,
          m.email || 'N/A',
          m.planName || 'N/A',
          formatDate(m.joinDate),
          m.status
        ])
      ];

      let csvString = csvContent.map(row => 
        row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(',')
      ).join('\n');

      // Create and download file
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      link.setAttribute('href', url);
      link.setAttribute('download', `gym-report-${new Date().toISOString().slice(0, 10)}.csv`);
      link.style.visibility = 'hidden';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Download failed:', error);
      alert('Failed to download report. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <div className="w-8 h-8 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-bold text-surface-900">Dashboard</h1>
        </div>
        <div className="flex gap-3 mt-4">
          <button 
            onClick={downloadReport}
            disabled={downloading}
            className="btn-secondary flex items-center gap-2"
          >
            <FiDownload /> {downloading ? 'Downloading...' : 'Download Report'}
          </button>
          <button className="btn-primary" onClick={() => navigate('/admin/members')}>Add Member</button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Total Active Members" 
          value={displayStats.activeMembers} 
          icon={FiUsers}
          trend={12}
          trendLabel="vs last month"
          color="primary"
        />
        <StatsCard 
          title="Active Plans" 
          value={displayStats.activePlans} 
          icon={FiCalendar}
          color="accent"
        />
        <StatsCard 
          title="Expiring Soon" 
          value={displayStats.expiringThisMonth} 
          icon={FiAlertCircle}
          color="warning"
        />
        <StatsCard 
          title="Total Trainers" 
          value={displayStats.totalTrainers} 
          icon={FiActivity}
          color="surface"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Members */}
        <Card className="lg:col-span-2 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-surface-900">Recent Registrations</h2>
            <button
              className="text-sm font-medium text-primary-600 hover:text-primary-700"
              onClick={() => navigate('/admin/members')}
            >
              View All
            </button>
          </div>
          
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-surface-50 text-surface-500 uppercase text-xs">
                <tr>
                  <th className="px-4 py-3 font-semibold rounded-l-lg">Member</th>
                  <th className="px-4 py-3 font-semibold">Plan</th>
                  <th className="px-4 py-3 font-semibold">Join Date</th>
                  <th className="px-4 py-3 font-semibold rounded-r-lg">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-100">
                {displayStats.recentMembers.length > 0 ? displayStats.recentMembers.map((member) => (
                  <tr key={member.memberId} className="hover:bg-surface-50 transition-colors">
                    <td className="px-4 py-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold text-xs ring-1 ring-white">
                        {getInitials(member.name)}
                      </div>
                      <div>
                        <p className="font-medium text-surface-900">{member.name}</p>
                        <p className="text-xs text-surface-500">{member.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-surface-700">{member.planName || 'â€”'}</td>
                    <td className="px-4 py-3 text-surface-700">{formatDate(member.joinDate)}</td>
                    <td className="px-4 py-3">
                      <Badge variant={member.status === 'ACTIVE' ? 'active' : 'inactive'}>
                        {member.status}
                      </Badge>
                    </td>
                  </tr>
                )) : (
                  <tr>
                    <td colSpan="4" className="px-4 py-8 text-center text-surface-500 text-sm">
                      No recent registrations found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Expiring Soon */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-surface-900">Expiring Soon</h2>
            <Badge variant="warning">{displayStats.expiringMembers.length}</Badge>
          </div>
          
          <div className="space-y-4">
            {displayStats.expiringMembers.length > 0 ? displayStats.expiringMembers.slice(0, 5).map((member) => (
              <div key={member.memberId} className="flex items-center justify-between p-3 rounded-xl bg-surface-50 border border-surface-100 hover:border-surface-200 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-warning-100 text-warning-700 flex items-center justify-center font-bold">
                    {getInitials(member.name)}
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-surface-900">{member.name}</h4>
                    <p className="text-xs text-surface-500">{formatDate(member.expiryDate)}</p>
                  </div>
                </div>
                <button
                  className="btn-sm btn-secondary text-xs"
                  onClick={() => navigate('/admin/renewals')}
                >
                  Renew
                </button>
              </div>
            )) : (
              <div className="text-center py-8">
                <FiAlertCircle className="mx-auto text-4xl text-surface-300 mb-2" />
                <p className="text-sm text-surface-500">No expiring memberships within 30 days.</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

