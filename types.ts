
export enum ContentType {
  VIDEO = 'VIDEO',
  PDF = 'PDF',
  TECHNIQUE = 'TECHNIQUE',
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: ContentType;
  url?: string; // URL for PDF or Video link
  thumbnail?: string;
  duration?: string; // For videos or exercises
  tags: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isTyping?: boolean;
}

export type View = 'dashboard' | 'techniques' | 'coach' | 'dossier';
