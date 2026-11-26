import { Link } from 'react-router-dom';
import { FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-950/80 z-10"></div>
          {/* Using a placeholder dark gym image */}
          <img 
            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
            alt="Gym Background" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-[-50px]">
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter mb-6 animate-fade-in drop-shadow-2xl">
            FORGE YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-primary-600">LEGACY</span>
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto mb-10 font-light drop-shadow-lg">
            Join the ultimate fitness experience. State-of-the-art equipment, elite trainers, and a community built on pushing limits.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/publiclayout/contact" 
              className="px-8 py-4 rounded-full bg-gradient-to-r from-primary-600 to-primary-500 text-white font-bold tracking-widest uppercase hover:shadow-[0_0_30px_rgba(37,99,235,0.35)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2"
            >
              Start Free Trial <FiArrowRight className="text-xl" />
            </Link>
            <Link 
              to="/publiclayout/pricing" 
              className="px-8 py-4 rounded-full bg-transparent border-2 border-slate-500 text-white font-bold tracking-widest uppercase hover:border-white hover:bg-white/10 transition-all flex items-center justify-center"
            >
              View Plans
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
             <h2 className="text-sm font-bold text-primary-500 tracking-widest uppercase mb-2">Why TitanFit</h2>
             <h3 className="text-3xl md:text-5xl font-black text-white">EXPECT ONLY THE BEST</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Premium Equipment", desc: "Top of the line machines and free weights to maximize your gains." },
              { title: "Expert Trainers", desc: "Certified professionals dedicated to your personal fitness journey and goals." },
              { title: "24/7 Access", desc: "Train on your schedule. We never close, so you never have an excuse." }
            ].map((feature, i) => (
              <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl hover:border-primary-500/50 transition-colors group">
                <div className="w-14 h-14 bg-primary-500/10 rounded-xl flex items-center justify-center text-primary-500 mb-6 group-hover:bg-primary-500 group-hover:text-white transition-colors">
                  <FiCheckCircle className="text-3xl" />
                </div>
                <h4 className="text-xl font-bold text-white mb-4">{feature.title}</h4>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
