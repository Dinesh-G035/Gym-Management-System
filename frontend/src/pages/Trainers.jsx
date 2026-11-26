import { useState, useEffect, useRef } from 'react';
import { trainerApi } from '../api/services';
import { Card, Badge } from '../components/ui';
import { getInitials } from '../utils/helpers';
import { FiPlus, FiMail, FiPhone, FiUsers, FiEdit2 } from 'react-icons/fi';

const initialFormData = {
  name: '',
  email: '',
  phone: '',
  specialization: '',
  availability: 'Available'
};

const Trainers = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [formData, setFormData] = useState(initialFormData);
  const formCardRef = useRef(null);

  const fetchTrainers = async () => {
    try {
      setLoading(true);
      const data = await trainerApi.getAll();
      setTrainers(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  useEffect(() => {
    if (!showForm || !formCardRef.current) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      formCardRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [showForm, editingTrainer]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTrainer) {
        await trainerApi.update(editingTrainer.trainerId, formData);
      } else {
        await trainerApi.create(formData);
      }

      handleCancel();
      fetchTrainers();
    } catch (error) {
      alert(error.message);
    }
  };

  const handleAddTrainer = () => {
    setEditingTrainer(null);
    setFormData(initialFormData);
    setShowForm(true);
  };

  const handleEdit = (trainer) => {
    setEditingTrainer(trainer);
    setFormData({
      name: trainer.name || '',
      email: trainer.email || '',
      phone: trainer.phone || '',
      specialization: trainer.specialization || '',
      availability: trainer.availability || 'Available'
    });
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTrainer(null);
    setFormData(initialFormData);
  };

  const availabilityColors = {
    'Available': 'active',
    'Busy': 'warning',
    'On Leave': 'inactive'
  };

  return (
    <div className="space-y-6">
      <div className="page-header">
        <div>
          <h1 className="page-title text-gradient">Trainers Directory</h1>
          <p className="page-subtitle">Manage fitness instructors and their member assignments.</p>
        </div>
        <button className="btn-primary" onClick={handleAddTrainer}>
          <FiPlus /> Add Trainer
        </button>
      </div>

      {showForm && (
        <Card ref={formCardRef} className="p-6 mb-6 border-t-4 border-t-primary-500 animate-slide-in">
          <h2 className="text-xl font-bold text-surface-900 mb-4">
            {editingTrainer ? `Edit ${editingTrainer.name}` : 'Add New Trainer'}
          </h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label">Full Name *</label>
              <input type="text" className="input" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} required/>
            </div>
            <div>
              <label className="label">Specialization *</label>
              <input type="text" className="input" placeholder="e.g. CrossFit, Yoga" value={formData.specialization} onChange={e => setFormData({...formData, specialization: e.target.value})} required/>
            </div>
            <div>
              <label className="label">Email *</label>
              <input type="email" className="input" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required/>
            </div>
            <div>
              <label className="label">Phone</label>
              <input type="tel" className="input" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})}/>
            </div>
            <div>
              <label className="label">Availability</label>
              <select className="select" value={formData.availability} onChange={e => setFormData({...formData, availability: e.target.value})}>
                <option value="Available">Available</option>
                <option value="Busy">Busy</option>
                <option value="On Leave">On Leave</option>
              </select>
            </div>
            
            <div className="md:col-span-2 flex justify-end gap-3 mt-4">
              <button type="button" className="btn-secondary" onClick={handleCancel}>Cancel</button>
              <button type="submit" className="btn-primary">
                {editingTrainer ? 'Update Trainer' : 'Save Trainer'}
              </button>
            </div>
          </form>
        </Card>
      )}

      {loading ? (
        <div className="p-12 text-center text-surface-500">Loading trainers...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trainers.map((trainer) => (
            <Card key={trainer.trainerId} hoverable className="p-6 flex flex-col items-center text-center relative">
              <button
                type="button"
                onClick={() => handleEdit(trainer)}
                className="absolute top-4 right-4 p-2 text-surface-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                aria-label={`Edit ${trainer.name}`}
              >
                <FiEdit2 />
              </button>
              <div className="w-20 h-20 rounded-full bg-surface-100 border-4 border-white shadow-sm flex items-center justify-center mb-4 text-2xl font-bold text-surface-600">
                {getInitials(trainer.name)}
              </div>
              <h3 className="text-lg font-bold text-surface-900">{trainer.name}</h3>
              <p className="text-sm font-medium text-primary-600 mb-4">{trainer.specialization}</p>
              
              <div className="flex flex-col gap-2 w-full text-left bg-surface-50 p-4 rounded-xl mb-4">
                <div className="flex items-center gap-3 text-sm text-surface-600">
                  <FiMail className="text-surface-400" /> {trainer.email}
                </div>
                {trainer.phone && (
                  <div className="flex items-center gap-3 text-sm text-surface-600">
                    <FiPhone className="text-surface-400" /> {trainer.phone}
                  </div>
                )}
              </div>
              
              <div className="w-full flex items-center justify-between border-t border-surface-100 pt-4 mt-auto gap-3">
                <div className="flex items-center gap-2 text-sm font-medium text-surface-700">
                  <FiUsers className="text-surface-400" />
                  {trainer.memberCount} Members
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={availabilityColors[trainer.availability] || 'surface'}>
                    {trainer.availability}
                  </Badge>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Trainers;

