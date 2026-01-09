
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Scan, ShieldCheck, Zap, Globe, Github } from 'lucide-react';
import { motion } from 'framer-motion';
import { BRANDING, OWNER_INFO } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const createSession = () => {
    setLoading(true);
    // In a real app, this calls the backend to generate a session ID and salt
    const sessionId = Math.random().toString(36).substring(2, 12);
    setTimeout(() => {
      navigate(`/session/${sessionId}`);
    }, 800);
  };

  return (
    <div className="flex flex-col items-center max-w-5xl mx-auto py-12">
      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <span className="px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6 inline-block">
          P2P File Sharing Reimagined
        </span>
        <h1 className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-white via-slate-200 to-slate-500 bg-clip-text text-transparent leading-tight">
          {BRANDING.tagline}
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Instant, secure, and encrypted file transfers between devices. 
          No accounts, no limits, no logs. Just scan and drop.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={createSession}
            disabled={loading}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-blue-900/20 active:scale-95 disabled:opacity-50"
          >
            {loading ? 'Initializing...' : <><Plus className="w-5 h-5" /> Create Transfer Session</>}
          </button>
          <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 transition-all active:scale-95">
            <Scan className="w-5 h-5" /> Scan QR to Receive
          </button>
        </div>
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full px-4">
        <FeatureCard 
          icon={<ShieldCheck className="w-6 h-6 text-green-400" />}
          title="End-to-End Secure"
          description="WebRTC P2P encryption ensures your data never touches a server for standard transfers."
        />
        <FeatureCard 
          icon={<Zap className="w-6 h-6 text-yellow-400" />}
          title="Instant Connect"
          description="Zero-config setup. Scan a QR code and you're ready to drop files immediately."
        />
        <FeatureCard 
          icon={<Globe className="w-6 h-6 text-blue-400" />}
          title="Cross-Platform"
          description="Works on any modern browser. Mobile to Desktop, Tablet to Tablet. No apps needed."
        />
      </div>

      {/* Credit Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-20 p-8 glass rounded-3xl w-full border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <div className="flex items-center gap-6">
          <img 
            src={`https://picsum.photos/seed/${OWNER_INFO.name}/200`} 
            alt={OWNER_INFO.name} 
            className="w-20 h-20 rounded-2xl grayscale hover:grayscale-0 transition-all duration-500 border-2 border-slate-700 p-1"
          />
          <div>
            <h3 className="text-xl font-bold text-white">Project Creator</h3>
            <p className="text-slate-400">{OWNER_INFO.name}</p>
            <p className="text-xs text-blue-400 font-mono mt-1">{OWNER_INFO.role}</p>
          </div>
        </div>
        <div className="flex gap-4">
          <a href={OWNER_INFO.linkedin} target="_blank" rel="noreferrer" className="p-3 bg-slate-800 rounded-xl hover:bg-blue-600 transition-colors">
            <Zap className="w-5 h-5" />
          </a>
          <a href={OWNER_INFO.github} target="_blank" rel="noreferrer" className="p-3 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors">
            <Github className="w-5 h-5" />
          </a>
        </div>
      </motion.div>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="p-8 glass rounded-3xl border border-slate-800 hover:border-slate-700 transition-all group">
    <div className="p-3 bg-slate-800/50 rounded-2xl w-fit mb-6 group-hover:bg-slate-700 transition-colors">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
  </div>
);

export default Home;
