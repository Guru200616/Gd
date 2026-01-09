
import React from 'react';
import { OWNER_INFO, BRANDING } from '../constants';
import { Mail, Linkedin, Github, ExternalLink } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="glass border-t border-slate-800 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-black text-white tracking-tighter">{BRANDING.name}</span>
            </div>
            <p className="text-slate-400 max-w-sm mb-6">
              A secure, high-speed, P2P file transfer utility designed for the modern web. 
              No installation required, just your browser and a QR code.
            </p>
            <p className="text-sm font-bold text-blue-400">
              {BRANDING.credit}
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Navigation</h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Home</a></li>
              <li><a href="#/docs" className="hover:text-blue-400 transition-colors">How it Works</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Security Audit</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 uppercase text-xs tracking-widest">Connect</h4>
            <div className="flex flex-col gap-4">
              <a href={OWNER_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a href={OWNER_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a href={`mailto:${OWNER_INFO.email}`} className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4" /> Contact Support
              </a>
              <a href={OWNER_INFO.leetcode} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors">
                <ExternalLink className="w-4 h-4" /> LeetCode
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} GDROP. Owned & Developed by {OWNER_INFO.name}.</p>
          <div className="flex gap-6">
            <span>India</span>
            <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
            <span>All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
