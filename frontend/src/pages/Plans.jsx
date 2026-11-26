import { useState, useEffect } from 'react';
import { planApi } from '../api/services';
import { Card, Badge } from '../components/ui';
import { formatCurrency } from '../utils/helpers';
import { FiPlus, FiCheck, FiEdit2, FiTrash2 } from 'react-icons/fi';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);

  const [formData, setFormData] = useState({
    planName: '', durationMonths: 1, price: '', benefits: ''
  });

  const fetchPlans = async () => {
    try {
      setLoading(true);
      const data = await planApi.getAll();
      setPlans(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...formData,
        durationMonths: parseInt(formData.durationMonths, 10),
        price: parseFloat(formData.price)
      };
      
      if (editingPlan) {
        await planApi.update(editingPlan, payload);
      } else {
        await planApi.create(payload);
      }
      
      setShowForm(false);
      setEditingPlan(null);
      setFormData({ planName: '', durationMonths: 1, price: '', benefits: '' });
      fetchPlans();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleEdit = (plan) => {
    setFormData({ 
      planName: plan.planName, 
      durationMonths: plan.durationMonths, 
      price: plan.price, 
      benefits: plan.benefits || '' 
    });
    setEditingPlan(plan.planId);
    setShowForm(true);
  };

  const handleDeactivate = async (id) => {
    if (confirm("Are you sure you want to deactivate this plan?")) {
      try {
        await planApi.delete(id);
        fetchPlans();
      } catch (err) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Subscription Plans</h1>
          <p className="page-subtitle">Configure pricing and duration for gym memberships.</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <FiPlus /> Create New Plan
        </button>
      </div>

      {showForm && (
        <Card className="p-6 mb-6 animate-slide-in">
          <h2 className="text-xl font-bold text-surface-900 mb-4">{editingPlan ? 'Edit Plan' : 'Create Plan'}</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Plan Name *</label>
              <input type="text" className="input" value={formData.planName} onChange={e => setFormData({...formData, planName: e.target.value})} required/>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="label">Duration (Months) *</label>
                <input type="number" min="1" className="input" value={formData.durationMonths} onChange={e => setFormData({...formData, durationMonths: e.target.value})} required/>
              </div>
              <div>
                <label className="label">Price (INR) *</label>
                <input type="number" min="0" step="0.01" className="input" value={formData.price} onChange={e => setFormData({...formData, price: e.target.value})} required/>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="label">Benefits (comma separated)</label>
              <input type="text" className="input" placeholder="Gym Access, Locker, WiFi..." value={formData.benefits} onChange={e => setFormData({...formData, benefits: e.target.value})} />
            </div>
            <div className="md:col-span-2 flex justify-end gap-3 mt-2">
              <button type="button" className="btn-secondary" onClick={() => { setShowForm(false); setEditingPlan(null); setFormData({ planName: '', durationMonths: 1, price: '', benefits: '' }); }}>Cancel</button>
              <button type="submit" className="btn-primary">{editingPlan ? 'Update Plan' : 'Save Plan'}</button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <div className="p-12 text-center text-surface-500">Loading plans...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <Card key={plan.planId} hoverable className={`relative overflow-hidden flex flex-col ${!plan.isActive ? 'opacity-60' : ''}`}>
              {!plan.isActive && (
                 <div className="absolute top-4 right-4"><Badge variant="inactive">Inactive</Badge></div>
              )}
              <div className="p-6 border-b border-surface-100 bg-surface-50/50">
                <h3 className="text-xl font-bold text-surface-900 mb-1">{plan.planName}</h3>
                <div className="flex items-end gap-1 mb-2">
                  <span className="text-3xl font-extrabold text-primary-600">{formatCurrency(plan.price)}</span>
                  <span className="text-sm font-medium text-surface-500 mb-1.5">/ {plan.durationMonths} mo{plan.durationMonths > 1 ? 's' : ''}</span>
                </div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs font-semibold text-surface-500 uppercase tracking-wider mb-4">Plan Benefits</p>
                <ul className="space-y-3 mb-6 flex-1">
                  {plan.benefits ? plan.benefits.split(',').map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-surface-700">
                      <FiCheck className="text-accent-500 text-base shrink-0 mt-0.5" />
                      <span>{benefit.trim()}</span>
                    </li>
                  )) : (
                    <li className="text-sm text-surface-400 italic">No specific benefits listed</li>
                  )}
                </ul>
                
                <div className="pt-4 border-t border-surface-100 flex items-center justify-between">
                  <span className="text-sm text-surface-500 font-medium">{plan.memberCount} active members</span>
                  {plan.isActive && (
                    <div className="flex gap-2">
                       <button onClick={() => handleEdit(plan)} className="p-2 text-surface-400 hover:text-primary-600 hover:bg-primary-50 rounded transition-colors"><FiEdit2 /></button>
                       <button onClick={() => handleDeactivate(plan.planId)} className="p-2 text-surface-400 hover:text-danger-600 hover:bg-danger-50 rounded transition-colors"><FiTrash2 /></button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Plans;

