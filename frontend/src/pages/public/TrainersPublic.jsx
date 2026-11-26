import { useState, useEffect } from 'react';

const TrainersPublic = () => {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrainers = async () => {
      try {
        const res = await fetch('http://localhost:8081/api/trainers');
        if (res.ok) {
          const data = await res.json();
          setTrainers(data);
        }
      } catch (error) {
        console.error("Failed to fetch trainers", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTrainers();
  }, []);

  return (
    <div className="w-full pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-sm font-bold text-primary-500 tracking-widest uppercase mb-2">Our Team</h1>
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Elite Trainers</h2>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">Push past your limits with guidance from the best in the industry. Our trainers are dedicated to your success.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 animate-fade-in" style={{animationDelay: '0.1s'}}>
          {trainers.length === 0 ? (
           <div className="col-span-full text-center text-slate-400 py-10 bg-slate-900 rounded-2xl border border-slate-800">
             No trainers found.
           </div> 
          ) : trainers.map((trainer, index) => (
            <div key={trainer.trainerId || index} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group hover:border-primary-500/50 transition-colors">
              <div className="h-64 bg-slate-800 relative overflow-hidden">
                {/* Placeholder Image for trainer */}
                <img 
                  src={`https://ui-avatars.com/api/?name=${encodeURIComponent(trainer.name)}&background=ea580c&color=fff&size=512&font-size=0.33`} 
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 to-transparent opacity-80"></div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-black text-white uppercase tracking-wider">{trainer.name}</h3>
                  <p className="text-primary-500 font-bold text-sm tracking-widest uppercase">{trainer.specialization}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-slate-400 text-sm mb-4">Availability: <span className="text-white">{trainer.availability || 'Contact for schedule'}</span></p>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Currently training:</span>
                  <span className="text-white font-bold bg-slate-800 px-3 py-1 rounded-full">{trainer.memberCount || 0} Members</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TrainersPublic;
