export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'parent' | 'specialist' | 'admin';
}

export interface Child {
  id: string;
  name: string;
  age: number;
  avatar?: string;
  condition: string;
  parentId: string;
}

export interface Plan {
  id: string;
  title: string;
  description: string;
  childId: string;
  status: 'active' | 'completed' | 'paused';
  progress: number;
  tasks: Task[];
  createdAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  dueDate?: Date;
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  senderName: string;
  timestamp: Date;
  type: 'text' | 'image' | 'file' | 'voice';
}

export interface Chat {
  id: string;
  title: string;
  participants: User[];
  messages: Message[];
  type: 'specialist' | 'support' | 'group';
}

export interface Consultation {
  id: string;
  title: string;
  specialistId: string;
  specialistName: string;
  childId: string;
  scheduledAt: Date;
  duration: number;
  status: 'scheduled' | 'completed' | 'cancelled';
  notes?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'article' | 'video' | 'guide';
  category: string;
  url: string;
  thumbnail?: string;
  isFavorite: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  maxParticipants: number;
  registeredCount: number;
  isRegistered: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'message' | 'reminder' | 'event' | 'system';
  timestamp: Date;
  read: boolean;
}