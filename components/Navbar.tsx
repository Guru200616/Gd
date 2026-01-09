
import React from 'react';
import { Link } from 'react-router-dom';
import { Share2, BookOpen, User, Github } from 'lucide-react';
import { BRANDING, OWNER_INFO } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-800 py-3">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="p-2 bg-blue-600 rounded-lg group-hover:bg-blue-500 transition-all">
            <Share2 className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tighter text-white">{BRANDING.name}</span>
        </Link>
        
        <div className="hidden md:flex items-center gap-6">
          <Link to="/docs" className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1">
            <BookOpen className="w-4 h-4" /> How it Works
          </Link>
          <a href={OWNER_INFO.github} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-400 hover:text-white transition-colors flex items-center gap-1">
            <Github className="w-4 h-4" /> GitHub
          </a>
          <Link to="/" className="bg-white/10 hover:bg-white/20 text-white px-4 py-1.5 rounded-full text-sm transition-all border border-white/10">
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
