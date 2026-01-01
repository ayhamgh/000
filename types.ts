
export enum TaskStatus {
  PENDING = 'PENDING',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED'
}

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  dueTime: string;
  assignedTo: string[]; 
  status: TaskStatus;
  createdAt: number;
}

export enum MessageType {
  TEXT = 'text',
  IMAGE = 'image',
  VIDEO = 'video',
  DOCUMENT = 'document',
  LOCATION = 'location'
}

export interface Message {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  mediaType?: MessageType;
  mediaUrl?: string;
  fileName?: string;
  location?: { lat: number; lng: number; address?: string };
  timestamp: number;
  groupId?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role?: string;
}

export enum GroupType {
  GROUP = 'GROUP',
  PRIVATE = 'PRIVATE'
}

export interface ChatGroup {
  id: string;
  name: string;
  type: GroupType;
  lastMessage?: string;
  lastTimestamp?: number;
  isMuted?: boolean;
  participantId?: string; // For private chats
  memberIds?: string[]; // معرفات الأعضاء المضافين للمجموعة
}
