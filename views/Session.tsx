
import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Lock, 
  Unlock, 
  Upload, 
  File, 
  X, 
  Download, 
  CheckCircle2, 
  Clock, 
  ArrowLeft,
  Share2,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GFile, SessionStatus } from '../types';

const Session: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const [status, setStatus] = useState<SessionStatus>(SessionStatus.WAITING);
  const [password, setPassword] = useState('');
  const [isLocked, setIsLocked] = useState(true);
  const [files, setFiles] = useState<GFile[]>([]);
  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setStatus(SessionStatus.EXPIRED);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'demo123') { // Mock logic
      setIsLocked(false);
      setStatus(SessionStatus.CONNECTED);
    } else {
      setWrongAttempts(prev => prev + 1);
      if (wrongAttempts >= 4) {
        alert("Too many attempts. Session locked for safety.");
        navigate('/');
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      // Added explicit type casting for file mapping to fix 'unknown' type error
      const newFiles = Array.from(e.target.files).map((f: any) => ({
        id: Math.random().toString(36),
        name: f.name,
        size: f.size,
        type: f.type,
        progress: 0,
        status: 'pending' as const
      }));
      setFiles(prev => [...prev, ...newFiles]);
      simulateUpload(newFiles);
    }
  };

  const simulateUpload = (pendingFiles: GFile[]) => {
    setStatus(SessionStatus.TRANSFERRING);
    pendingFiles.forEach(file => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 20;
        if (progress >= 100) {
          progress = 100;
          clearInterval(interval);
          setFiles(current => current.map(f => f.id === file.id ? { ...f, progress: 100, status: 'done' } : f));
          checkAllDone();
        } else {
          setFiles(current => current.map(f => f.id === file.id ? { ...f, progress } : f));
        }
      }, 500);
    });
  };

  const checkAllDone = () => {
    // In a real app, logic would wait for all files to be marked 'done'
    // For simulation, we just stay in transferring or idle.
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  if (status === SessionStatus.EXPIRED) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <Clock className="w-16 h-16 text-red-500 mb-4" />
        <h2 className="text-3xl font-bold mb-2">Session Expired</h2>
        <p className="text-slate-400 mb-8">For security, sessions only last 10 minutes.</p>
        <button onClick={() => navigate('/')} className="px-6 py-2 bg-blue-600 rounded-xl">Back to Start</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
          <ArrowLeft className="w-4 h-4" /> Back Home
        </button>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5 text-xs font-mono px-3 py-1 bg-slate-800 rounded-full text-slate-400">
            <Clock className="w-3 h-3" /> EXPIRES IN: {formatTime(timeLeft)}
          </span>
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            status === SessionStatus.CONNECTED ? 'bg-green-500/20 text-green-400' : 'bg-blue-500/20 text-blue-400'
          }`}>
            {status}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Connection Info */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass p-8 rounded-3xl border border-slate-800 text-center">
            <div className="mb-6 p-4 bg-white rounded-2xl inline-block qr-glow">
              <QRCodeSVG 
                value={window.location.href} 
                size={200}
                level="H"
                includeMargin={false}
              />
            </div>
            <h3 className="text-xl font-bold mb-2">Device Connection QR</h3>
            <p className="text-sm text-slate-400 mb-6">Scan this on the receiving device to connect instantly.</p>
            <div className="flex items-center gap-2 p-3 bg-slate-900/50 rounded-xl border border-slate-800 text-slate-300 font-mono text-xs overflow-hidden">
              <span className="truncate flex-grow">{window.location.href}</span>
              <button className="p-2 hover:bg-slate-800 rounded-md">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
          
          <div className="glass p-6 rounded-3xl border border-slate-800">
             <div className="flex items-center gap-3 mb-4">
               <div className="p-2 bg-blue-500/10 rounded-lg">
                 <Lock className="w-5 h-5 text-blue-400" />
               </div>
               <h3 className="font-bold">Security Status</h3>
             </div>
             <p className="text-sm text-slate-400 mb-4">
               {isLocked 
                ? "This session is password protected. Share the password with the receiver."
                : "Secure P2P tunnel established. Ready to drop."}
             </p>
             {isLocked ? (
               <form onSubmit={handleUnlock} className="space-y-3">
                 <input 
                   type="password" 
                   placeholder="Enter Session Password"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                 />
                 <button className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl transition-all">
                   Verify Access
                 </button>
                 <p className="text-[10px] text-slate-500 text-center">Default for demo: <span className="text-blue-400">demo123</span></p>
               </form>
             ) : (
               <div className="flex items-center gap-2 text-green-400 font-medium text-sm py-2 px-3 bg-green-400/10 rounded-xl">
                 <Unlock className="w-4 h-4" /> Authenticated
               </div>
             )}
          </div>
        </div>

        {/* Right Column: File Area */}
        <div className="lg:col-span-7">
          <div className={`glass p-8 rounded-3xl border h-full flex flex-col transition-all ${isLocked ? 'border-slate-800 opacity-50 pointer-events-none' : 'border-slate-700'}`}>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-2xl font-bold">Transfer Queue</h3>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="px-4 py-2 bg-white text-slate-900 font-bold rounded-xl flex items-center gap-2 hover:bg-slate-200 transition-colors"
              >
                <Upload className="w-4 h-4" /> Add Files
              </button>
              <input 
                type="file" 
                multiple 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileChange}
              />
            </div>

            {files.length === 0 ? (
              <div className="flex-grow flex flex-col items-center justify-center py-20 text-slate-500 border-2 border-dashed border-slate-800 rounded-2xl">
                <File className="w-12 h-12 mb-4 opacity-20" />
                <p>No files in queue yet</p>
                <p className="text-xs mt-2">Drag and drop files here</p>
              </div>
            ) : (
              <div className="space-y-3">
                <AnimatePresence>
                  {files.map(file => (
                    <motion.div 
                      key={file.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="p-4 bg-slate-900/50 rounded-2xl border border-slate-800 flex items-center gap-4"
                    >
                      <div className="p-3 bg-slate-800 rounded-xl">
                        <File className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <p className="font-bold truncate text-sm">{file.name}</p>
                          <span className="text-[10px] text-slate-500 uppercase">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                        </div>
                        <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-blue-500"
                            initial={{ width: 0 }}
                            animate={{ width: `${file.progress}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        {file.status === 'done' ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <button className="p-2 text-slate-500 hover:text-white transition-colors">
                            <X className="w-5 h-5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}

            {files.some(f => f.status === 'done') && (
              <div className="mt-8 p-4 bg-green-500/10 rounded-2xl border border-green-500/20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="text-sm font-medium text-green-300">Files ready on remote device</span>
                </div>
                <button className="text-xs font-bold text-green-400 hover:underline">Download All</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Session;
