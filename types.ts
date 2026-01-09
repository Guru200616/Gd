
export enum SessionStatus {
  IDLE = 'IDLE',
  CREATING = 'CREATING',
  WAITING = 'WAITING',
  CONNECTED = 'CONNECTED',
  TRANSFERRING = 'TRANSFERRING',
  COMPLETED = 'COMPLETED',
  EXPIRED = 'EXPIRED'
}

export interface GFile {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: 'pending' | 'uploading' | 'downloading' | 'done' | 'error';
  url?: string;
}

export interface UserSession {
  id: string;
  passwordHash?: string;
  createdAt: number;
  expiresAt: number;
  role: 'sender' | 'receiver';
}

export interface ContactInfo {
  name: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  leetcode: string;
}
