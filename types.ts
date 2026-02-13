
export type Country = 'Brasil' | 'Portugal' | 'EUA' | 'Global';

export interface User {
  id: string;
  username: string;
  name: string;
  email: string;
  password?: string;
  bio: string;
  avatar: string;
  country: Country;
  followers: string[]; // IDs
  following: string[]; // IDs
  isProfessional: boolean;
  category?: string;
  createdAt: string;
}

export interface AppNotification {
  id: string;
  userId: string; // Recipient
  fromUserId: string;
  fromUsername: string;
  fromUserAvatar: string;
  type: 'follow' | 'like' | 'comment' | 'post' | 'system' | 'share';
  message: string;
  targetId?: string; // Post ID if applicable
  isRead: boolean;
  timestamp: string;
}

export interface Story {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  mediaUrl: string;
  isRead: boolean;
}

export interface Post {
  id: string;
  userId: string;
  username: string;
  userAvatar: string;
  media: { url: string; type: 'image' | 'video' }[];
  caption: string;
  likes: string[]; // User IDs
  comments: Comment[];
  country: Country;
  tags: string[];
  isPinned?: boolean;
  isArchived?: boolean;
  isPromoted?: boolean;
  isReel?: boolean;
  musicTitle?: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  userId: string;
  username: string;
  text: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string; // User ID or Group ID
  text?: string;
  mediaUrl?: string;
  mediaType?: 'image' | 'video' | 'audio';
  isRead: boolean;
  timestamp: string;
}

export interface GroupChat {
  id: string;
  name: string;
  avatar: string;
  memberIds: string[];
  createdAt: string;
}

export interface AdCampaign {
  id: string;
  postId: string;
  userId: string;
  budgetTotal: number;
  costPerView: number;
  viewsTarget: number;
  viewsDelivered: number;
  status: 'active' | 'paused' | 'finished';
}

export enum AppScreen {
  SPLASH = 'SPLASH',
  AUTH = 'AUTH',
  FEED = 'FEED',
  EXPLORE = 'EXPLORE',
  CREATE = 'CREATE',
  PROFILE = 'PROFILE',
  AI_BOT = 'AI_BOT',
  DM = 'DM',
  ADS_MANAGER = 'ADS_MANAGER',
  REELS = 'REELS',
  ARCHIVE = 'ARCHIVE',
  NOTIFICATIONS = 'NOTIFICATIONS'
}
