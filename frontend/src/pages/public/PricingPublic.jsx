import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FiCheck, FiStar } from 'react-icons/fi';

const PricingPublic = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const res = await fetch('http://localhost:8081/api/plans/active');
        if (res.ok) {
          const data = await res.json();
          setPlans(data);
        }
      } catch (error) {
        console.error("Failed to fetch plans", error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  return (
    <div className="w-full pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-sm font-bold text-primary-500 tracking-widest uppercase mb-2">Memberships</h1>
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Choose Your Path</h2>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">Find the perfect plan for your fitness goals. No hidden fees. Zero compromises.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      ) : (
        <div className={`grid grid-cols-1 md:grid-cols-${plans.length > 3 ? '3 lg:grid-cols-4' : plans.length} gap-8 animate-fade-in`} style={{animationDelay: '0.1s'}}>
          {plans.length === 0 ? (
           <div className="col-span-full text-center text-slate-400 py-10 bg-slate-900 rounded-2xl border border-slate-800">
             No active plans found. Please check back later.
           </div> 
          ) : plans.map((plan, index) => {
            // Emphasize the middle plan if 3 plans exist
            const isPopular = plans.length >= 3 && index === 1;
            
            return (
              <div 
                key={plan.planId} 
                className={`relative rounded-3xl ${isPopular ? 'bg-gradient-to-b from-primary-600/20 to-slate-900 border-primary-500 scale-105 shadow-2xl shadow-primary-900/20 z-10' : 'bg-slate-900 border-slate-800'} border p-8 flex flex-col transition-all hover:-translate-y-2`}
              >
                {isPopular && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-white text-xs font-bold uppercase tracking-wider py-1 px-4 rounded-full flex items-center gap-1 shadow-lg shadow-primary-500/30">
                    <FiStar /> Most Popular
                  </div>
                )}
                
                <h3 className="text-2xl font-bold text-white mb-2">{plan.planName}</h3>
                <div className="flex items-baseline gap-2 mb-6">
                  <span className="text-4xl font-black text-white">${plan.price}</span>
                  <span className="text-slate-400">/ {plan.durationMonths === 1 ? 'Month' : `${plan.durationMonths} Months`}</span>
                </div>
                
                <div className="w-full h-px bg-slate-800 mb-6"></div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.benefits ? plan.benefits.split(',').map((benefit, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <FiCheck className="text-primary-500 mt-1 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{benefit.trim()}</span>
                    </li>
                  )) : (
                    <li className="flex items-start gap-3">
                      <FiCheck className="text-primary-500 mt-1 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">Full Gym Access</span>
                    </li>
                  )}
                </ul>
                
                <Link 
                  to="/publiclayout/contact" 
                  className={`block w-full text-center py-4 rounded-xl font-bold tracking-wider uppercase transition-colors ${isPopular ? 'bg-primary-500 hover:bg-primary-600 text-white' : 'bg-slate-800 hover:bg-slate-700 text-white'}`}
                >
                  Get Started
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default PricingPublic;
