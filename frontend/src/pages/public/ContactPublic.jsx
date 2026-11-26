import { useState } from 'react';
import { FiMail, FiMapPin, FiPhone, FiSend, FiCheckCircle } from 'react-icons/fi';

const ContactPublic = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'General Inquiry',
    message: ''
  });
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');
    
    try {
      const response = await fetch('http://localhost:8081/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', phone: '', interest: 'General Inquiry', message: '' });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  return (
    <div className="w-full pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-16 animate-fade-in">
        <h1 className="text-sm font-bold text-primary-500 tracking-widest uppercase mb-2">Get Started</h1>
        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter">Join the Family</h2>
        <p className="mt-4 text-slate-400 max-w-2xl mx-auto">Have questions or ready to start your free trial? Drop us a message below and our team will get back to you within 24 hours.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1 space-y-8 animate-fade-in" style={{animationDelay: '0.1s'}}>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-primary-500/10 p-3 rounded-lg text-primary-500 mt-1">
              <FiMapPin className="text-xl" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-2">Location</h3>
              <p className="text-slate-400 text-sm">123 Iron Avenue<br />Muscle City, NY 10001<br />United States</p>
            </div>
          </div>
          
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-primary-500/10 p-3 rounded-lg text-primary-500 mt-1">
              <FiPhone className="text-xl" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-2">Phone</h3>
              <p className="text-slate-400 text-sm">+1 (555) 123-4567<br />+1 (555) 987-6543</p>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex items-start gap-4">
            <div className="bg-primary-500/10 p-3 rounded-lg text-primary-500 mt-1">
              <FiMail className="text-xl" />
            </div>
            <div>
              <h3 className="text-white font-bold mb-2">Email</h3>
              <p className="text-slate-400 text-sm">hello@titanfit.com<br />support@titanfit.com</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 animate-fade-in" style={{animationDelay: '0.2s'}}>
          <div className="bg-slate-900 border border-slate-800 p-8 md:p-10 rounded-2xl relative overflow-hidden">
            {/* Ambient background glow inside form */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600/5 blur-[80px] rounded-full pointer-events-none"></div>

            {status === 'success' ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FiCheckCircle className="text-4xl hover:animate-[spin_0.5s_ease-out]" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Request Received!</h3>
                <p className="text-slate-400">Thank you for reaching out. A TitanFit representative will contact you shortly.</p>
                <button onClick={() => setStatus('idle')} className="mt-8 text-primary-500 font-bold uppercase tracking-wider text-sm hover:text-primary-400">Send Another Message</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                {status === 'error' && (
                  <div className="p-4 bg-red-500/10 border border-red-500/50 text-red-500 rounded-lg text-sm">
                    Failed to send message. Please try again or call us.
                  </div>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors" 
                      placeholder="John Doe" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Phone Number</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors" 
                      placeholder="(555) 000-0000" 
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">Email Address</label>
                    <input 
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors" 
                      placeholder="john@example.com" 
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-400 mb-2">I am interested in...</label>
                    <select 
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors appearance-none"
                    >
                      <option>General Inquiry</option>
                      <option>Membership Plans</option>
                      <option>Personal Training</option>
                      <option>Free Trial</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Your Message</label>
                  <textarea 
                    rows="4" 
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors" 
                    placeholder="Tell us what you're looking for..."
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={status === 'loading'}
                  className="w-full rounded-lg bg-primary-600 text-white font-bold tracking-widest uppercase py-4 hover:bg-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {status === 'loading' ? 'Sending...' : (
                    <>Send Message <FiSend /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPublic;
