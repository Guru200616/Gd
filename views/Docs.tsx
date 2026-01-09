
import React from 'react';
import { motion } from 'framer-motion';
import { 
  Network, 
  ShieldAlert, 
  Workflow, 
  Database, 
  FileText, 
  Code,
  CheckCircle,
  HelpCircle,
  Link as LinkIcon
} from 'lucide-react';
import { SYSTEM_FLOWCHART_TEXT, DATABASE_SCHEMA_DOC, BRANDING, OWNER_INFO } from '../constants';

const Docs: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto py-12">
      <div className="mb-16">
        <h1 className="text-4xl font-black mb-4">Project Documentation</h1>
        <p className="text-slate-400 text-lg">Detailed system architecture, workflow, and security protocols for {BRANDING.name}.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        {/* Navigation */}
        <div className="md:col-span-3">
          <div className="sticky top-24 space-y-1">
            <DocNavLink icon={<Workflow className="w-4 h-4" />} label="System Flowchart" href="#flowchart" />
            <DocNavLink icon={<CheckCircle className="w-4 h-4" />} label="Step-by-Step Working" href="#workflow" />
            <DocNavLink icon={<Database className="w-4 h-4" />} label="Database Schema" href="#database" />
            <DocNavLink icon={<Code className="w-4 h-4" />} label="File Structure" href="#structure" />
            <DocNavLink icon={<ShieldAlert className="w-4 h-4" />} label="Security Features" href="#security" />
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-9 space-y-20">
          
          {/* Flowchart Section */}
          <section id="flowchart" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Workflow className="w-6 h-6 text-blue-500" /> System Flowchart
            </h2>
            <div className="glass p-8 rounded-3xl border border-slate-800 bg-slate-900/50">
              <pre className="font-mono text-sm leading-relaxed text-blue-400 whitespace-pre-wrap">
                {SYSTEM_FLOWCHART_TEXT}
              </pre>
            </div>
            <p className="mt-4 text-slate-400 text-sm italic">
              * Note: P2P transfer uses WebRTC DataChannels, bypassing the server entirely for file data.
            </p>
          </section>

          {/* Workflow Section */}
          <section id="workflow" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-500" /> Step-by-Step Workflow
            </h2>
            <div className="space-y-6">
              <Step number="01" title="Initialization">
                Sender opens GDROP and creates a session. The backend generates a unique UUID and a cryptographic salt for password hashing.
              </Step>
              <Step number="02" title="Password Hashing">
                A password is set by the sender, hashed using Argon2/Bcrypt on the server, and stored temporarily.
              </Step>
              <Step number="03" title="QR Signaling">
                A QR code is generated containing the session ID and specialized signaling parameters for the signaling server.
              </Step>
              <Step number="04" title="Authentication">
                The receiver scans the QR, enters the password. The server verifies against the hash. Max 5 attempts allowed.
              </Step>
              <Step number="05" title="WebRTC Handshake">
                Signaling server (Socket.IO) exchanges ICE candidates and SDP offers between the two peers.
              </Step>
              <Step number="06" title="P2P Data Channel">
                A direct peer-to-peer tunnel is established. Files are chunked into 16KB-64KB buffers and sent across the channel.
              </Step>
              <Step number="07" title="Hybrid Fallback">
                If WebRTC fails or file size exceeds P2P limits (e.g., mobile backgrounding), files are uploaded to Supabase Storage with E2EE.
              </Step>
            </div>
          </section>

          {/* Database Section */}
          <section id="database" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Database className="w-6 h-6 text-purple-500" /> Database Design (Supabase)
            </h2>
            <div className="glass p-8 rounded-3xl border border-slate-800 bg-slate-900/50 overflow-x-auto">
              <pre className="font-mono text-sm leading-relaxed text-slate-300">
                {DATABASE_SCHEMA_DOC}
              </pre>
            </div>
          </section>

          {/* Structure Section */}
          <section id="structure" className="scroll-mt-24">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Code className="w-6 h-6 text-yellow-500" /> Project File Structure
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FileCard name="app/page.tsx" role="Landing page & Session creation logic" />
              <FileCard name="lib/webrtc.ts" role="P2P connection manager & ICE handlers" />
              <FileCard name="lib/socket.ts" role="Real-time signaling client implementation" />
              <FileCard name="components/QRCode.tsx" role="Dynamic SVG QR generation & styling" />
              <FileCard name="backend/server.js" role="Express + Socket.IO signaling server" />
              <FileCard name="backend/auth.js" role="JWT & Password hashing (Bcrypt) middleware" />
            </div>
          </section>

          {/* Contact Footer */}
          <section className="pt-20 border-t border-slate-800 text-center">
             <div className="p-10 glass rounded-[3rem] border border-blue-500/20">
                <HelpCircle className="w-12 h-12 text-blue-500 mx-auto mb-6" />
                <h3 className="text-3xl font-black mb-4">Have questions for Viva?</h3>
                <p className="text-slate-400 mb-8 max-w-lg mx-auto">
                  Feel free to reach out to the developer directly for technical clarification or internship opportunities.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <a href={`mailto:${OWNER_INFO.email}`} className="px-6 py-3 bg-white text-slate-900 font-bold rounded-2xl hover:bg-slate-200 transition-all flex items-center gap-2">
                    Email Guru
                  </a>
                  <a href={OWNER_INFO.linkedin} target="_blank" rel="noreferrer" className="px-6 py-3 bg-slate-800 text-white font-bold rounded-2xl hover:bg-slate-700 transition-all flex items-center gap-2">
                    <LinkIcon className="w-4 h-4" /> LinkedIn Profile
                  </a>
                </div>
             </div>
          </section>

        </div>
      </div>
    </div>
  );
};

const DocNavLink = ({ icon, label, href }: { icon: React.ReactNode, label: string, href: string }) => (
  <a 
    href={href} 
    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-all"
  >
    {icon} {label}
  </a>
);

// Changed children to optional to fix "children missing" error at call site
const Step = ({ number, title, children }: { number: string, title: string, children?: React.ReactNode }) => (
  <div className="flex gap-6 group">
    <div className="flex flex-col items-center">
      <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-xs font-bold text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
        {number}
      </div>
      <div className="flex-grow w-px bg-slate-800 my-2"></div>
    </div>
    <div className="pb-8">
      <h4 className="text-lg font-bold mb-2 text-white">{title}</h4>
      <p className="text-slate-400 text-sm leading-relaxed">{children}</p>
    </div>
  </div>
);

const FileCard = ({ name, role }: { name: string, role: string }) => (
  <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl">
    <div className="text-xs font-mono text-blue-400 mb-1">{name}</div>
    <div className="text-xs text-slate-500">{role}</div>
  </div>
);

export default Docs;
