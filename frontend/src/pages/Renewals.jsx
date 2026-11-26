import { useState, useEffect } from 'react';
import { renewalApi, planApi } from '../api/services';
import { Card, Badge } from '../components/ui';
import { formatDate, formatCurrency, getDaysUntilExpiry } from '../utils/helpers';
import { FiRepeat } from 'react-icons/fi';
import { FiAlertCircle } from 'react-icons/fi';

const Renewals = () => {
  const [expiring, setExpiring] = useState([]);
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMember, setSelectedMember] = useState(null);
  
  // Renewal Form Data
  const [planId, setPlanId] = useState('');
  const [amountPaid, setAmountPaid] = useState('');

  const fetchData = async () => {
    try {
      setLoading(true);
      const [expiringData, plansData] = await Promise.all([
         renewalApi.getExpiring(30),
         planApi.getActive()
      ]);
      setExpiring(expiringData);
      setPlans(plansData);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handlePlanSelect = (e) => {
    const pId = e.target.value;
    setPlanId(pId);
    const selectedPlan = plans.find(p => p.planId.toString() === pId);
    if (selectedPlan) {
      setAmountPaid(selectedPlan.price);
    }
  };

  const handleRenew = async (e) => {
    e.preventDefault();
    try {
      await renewalApi.renew({
        memberId: selectedMember.memberId,
        planId: parseInt(planId, 10),
        amountPaid: parseFloat(amountPaid)
      });
      setSelectedMember(null);
      setPlanId('');
      setAmountPaid('');
      fetchData(); // Refresh list
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Membership Renewals</h1>
          <p className="page-subtitle">Track expiring memberships and process renewals.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="flex flex-col h-full">
            <div className="p-4 border-b border-surface-200 bg-surface-50 rounded-t-2xl flex items-center justify-between">
              <h2 className="text-lg font-bold text-surface-900 flex items-center gap-2">
                <FiAlertCircle className="text-warning-500" />
                Expiring within 30 days
              </h2>
              <Badge variant="warning">{expiring.length} Members</Badge>
            </div>
            
            <div className="table-container border-0 rounded-none rounded-b-2xl">
              {loading ? (
                <div className="p-8 text-center text-surface-500">Loading data...</div>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Current Plan</th>
                      <th>Expiry</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {expiring.length > 0 ? expiring.map((member) => {
                      const days = getDaysUntilExpiry(member.expiryDate);
                      return (
                        <tr key={member.memberId}>
                          <td className="font-medium text-surface-900">{member.name}</td>
                          <td className="text-surface-600">{member.planName}</td>
                          <td>
                            <div className="text-surface-900">{formatDate(member.expiryDate)}</div>
                            <div className={`text-xs font-medium ${days <= 7 ? 'text-danger-600' : 'text-warning-600'}`}>
                              {days < 0 ? 'Expired' : `${days} days left`}
                            </div>
                          </td>
                          <td>
                            <button 
                              className="btn-sm btn-accent"
                              onClick={() => {
                                setSelectedMember(member);
                                setPlanId(member.planId);
                                const currentPlan = plans.find(p => p.planId === member.planId);
                                setAmountPaid(currentPlan ? currentPlan.price : '');
                              }}
                            >
                              <FiRepeat /> Renew
                            </button>
                          </td>
                        </tr>
                      )
                    }) : (
                      <tr>
                        <td colSpan="4" className="py-8 text-center text-surface-500">No expiring memberships found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </Card>
        </div>

        {/* Renewal Panel */}
        <div className="lg:col-span-1">
          <Card className="p-6 sticky top-24">
            <h2 className="text-lg font-bold text-surface-900 mb-6">Process Renewal</h2>
            
            {!selectedMember ? (
              <div className="text-center py-12 px-4 border-2 border-dashed border-surface-200 rounded-xl bg-surface-50">
                <FiRepeat className="mx-auto text-4xl text-surface-300 mb-3" />
                <p className="text-sm text-surface-500">Select a member from the list to process their renewal.</p>
              </div>
            ) : (
              <form onSubmit={handleRenew} className="space-y-4 animate-fade-in">
                <div className="bg-primary-50 text-primary-900 p-4 rounded-xl border border-primary-100">
                  <p className="text-xs font-semibold text-primary-600 uppercase mb-1">Renewing For</p>
                  <p className="font-bold text-lg">{selectedMember.name}</p>
                  <p className="text-sm text-primary-700 opacity-80">Exp: {formatDate(selectedMember.expiryDate)}</p>
                </div>

                <div>
                  <label className="label">Select Plan</label>
                  <select className="select" value={planId} onChange={handlePlanSelect} required>
                    <option value="">-- Choose Plan --</option>
                    {plans.map(p => (
                      <option key={p.planId} value={p.planId}>
                        {p.planName} ({p.durationMonths}m) - {formatCurrency(p.price)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="label">Amount Paid</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-500 font-medium tracking-wider">â‚¹</span>
                    <input 
                      type="number" 
                      className="input pl-8" 
                      value={amountPaid} 
                      onChange={e => setAmountPaid(e.target.value)} 
                      min="0" step="0.01" 
                      required 
                    />
                  </div>
                </div>

                <div className="pt-4 flex gap-3">
                  <button type="button" className="btn-secondary flex-1" onClick={() => setSelectedMember(null)}>Cancel</button>
                  <button type="submit" className="btn-primary flex-1">Confirm Renewal</button>
                </div>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Renewals;

