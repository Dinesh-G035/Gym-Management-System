import { Link } from 'react-router-dom';
import { FiActivity, FiFacebook, FiInstagram, FiTwitter, FiYoutube } from 'react-icons/fi';

const PublicFooter = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/50 pt-16 pb-8 z-10 relative mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
          
          <div className="md:col-span-1">
            <Link to="/publiclayout" className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary-600 to-accent-400 flex items-center justify-center">
                <FiActivity className="text-white text-md" />
              </div>
              <span className="text-white text-xl font-black tracking-widest uppercase">Titan<span className="text-primary-500">Fit</span></span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering your fitness journey with state-of-the-art equipment, expert trainers, and a community that pushes you to your limits.
            </p>
            <div className="flex gap-4">
              <a href="#" className="h-10 w-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600 hover:border-primary-500 transition-all">
                <FiInstagram />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600 hover:border-primary-500 transition-all">
                <FiFacebook />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-primary-600 hover:border-primary-500 transition-all">
                <FiYoutube />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><Link to="/publiclayout" className="text-slate-400 hover:text-primary-500 transition-colors text-sm">Home</Link></li>
              <li><Link to="/publiclayout/pricing" className="text-slate-400 hover:text-primary-500 transition-colors text-sm">Memberships</Link></li>
              <li><Link to="/publiclayout/trainers" className="text-slate-400 hover:text-primary-500 transition-colors text-sm">Our Trainers</Link></li>
              <li><Link to="/publiclayout/contact" className="text-slate-400 hover:text-primary-500 transition-colors text-sm">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Our Hours</h4>
            <ul className="space-y-3">
              <li className="flex justify-between text-sm"><span className="text-slate-400">Monday - Friday</span> <span className="text-white">5:00 AM - 11:00 PM</span></li>
              <li className="flex justify-between text-sm"><span className="text-slate-400">Saturday</span> <span className="text-white">6:00 AM - 8:00 PM</span></li>
              <li className="flex justify-between text-sm"><span className="text-slate-400">Sunday</span> <span className="text-white">7:00 AM - 6:00 PM</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold uppercase tracking-wider mb-6">Newsletter</h4>
            <p className="text-slate-400 text-sm mb-4">Subscribe for the latest tips, challenges, and promos.</p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="bg-slate-900 border border-slate-800 text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:border-primary-500 text-sm" />
              <button className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2 rounded-r-md transition-colors font-bold text-sm">Go</button>
            </form>
          </div>
          
        </div>
        
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs">© {new Date().getFullYear()} TitanFit Gym. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-slate-500">
            <Link to="/admin" className="hover:text-white transition">Admin Portal</Link>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
            <a href="#" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default PublicFooter;
