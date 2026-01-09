
import React from 'react';

export const OWNER_INFO = {
  name: "Guru Rengarajan",
  role: "Full-Stack Developer",
  email: "rguru160706@gmail.com",
  whatsapp: "https://wa.me/919487636133",
  linkedin: "https://www.linkedin.com/in/guru-rengarajan-06231a306",
  github: "https://github.com/Guru200616",
  leetcode: "https://leetcode.com/u/GuruRengarajan/",
};

export const BRANDING = {
  name: "GDROP",
  tagline: "Scan. Connect. Drop Files.",
  credit: "Built with ❤️ by Guru Rengarajan",
};

export const SYSTEM_FLOWCHART_TEXT = `
START
→ Open GDROP
→ Create Session / Scan QR
→ Password Setup & Verification
→ WebSocket Connection (Signaling)
→ WebRTC P2P DataChannel Connection
→ File Size Check (Small: P2P, Large: Cloud Fallback)
→ Progress Streaming & ACK
→ Download Trigger on Remote Device
→ Session Expiry (Auto-Cleanup)
→ END
`;

export const DATABASE_SCHEMA_DOC = `
- Table: SESSIONS
  Fields: id (UUID), pass_hash (String), created_at (Timestamp), expires_at (Timestamp)
  Purpose: Orchestrate connections.

- Table: FILES
  Fields: id (UUID), session_id (FK), name (String), size (Int), storage_path (String)
  Purpose: Handle large file fallbacks (Supabase Storage).

- Table: ATTEMPTS
  Fields: session_id (FK), count (Int), last_try (Timestamp)
  Purpose: Prevent brute-force (Max 5 attempts).
`;
