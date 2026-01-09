
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './views/Home';
import Session from './views/Session';
import Docs from './views/Docs';
import { BRANDING } from './constants';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-blue-500/30">
        <Navbar />
        
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/session/:id" element={<Session />} />
            <Route path="/docs" element={<Docs />} />
            <Route path="*" element={
              <div className="flex flex-col items-center justify-center py-20">
                <h1 className="text-6xl font-black mb-4">404</h1>
                <p className="text-slate-400 mb-8">This drop zone doesn't exist.</p>
                <Link to="/" className="px-6 py-2 bg-blue-600 rounded-full hover:bg-blue-500 transition-colors">
                  Return Base
                </Link>
              </div>
            } />
          </Routes>
        </main>

        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
