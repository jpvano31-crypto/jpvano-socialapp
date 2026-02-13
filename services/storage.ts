
import { User, Post, Message, AdCampaign, GroupChat, AppNotification } from '../types';

const KEYS = {
  USERS: 'jpvano_users',
  POSTS: 'jpvano_posts',
  MESSAGES: 'jpvano_messages',
  GROUPS: 'jpvano_groups',
  ADS: 'jpvano_ads',
  NOTIFICATIONS: 'jpvano_notifications',
  SESSION: 'jpvano_session'
};

const safeGet = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch (e) {
    console.warn('Storage access denied');
    return null;
  }
};

const safeSet = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch (e) {
    console.error('Failed to save to storage');
  }
};

export const Storage = {
  getUsers: (): User[] => JSON.parse(safeGet(KEYS.USERS) || '[]'),
  saveUser: (user: User) => {
    const users = Storage.getUsers();
    safeSet(KEYS.USERS, JSON.stringify([...users.filter(u => u.id !== user.id), user]));
  },
  
  getPosts: (): Post[] => JSON.parse(safeGet(KEYS.POSTS) || '[]'),
  savePost: (post: Post) => {
    const posts = Storage.getPosts();
    safeSet(KEYS.POSTS, JSON.stringify([post, ...posts.filter(p => p.id !== post.id)]));
  },

  getMessages: (): Message[] => JSON.parse(safeGet(KEYS.MESSAGES) || '[]'),
  saveMessage: (msg: Message) => {
    const msgs = Storage.getMessages();
    safeSet(KEYS.MESSAGES, JSON.stringify([...msgs, msg]));
  },

  getGroups: (): GroupChat[] => JSON.parse(safeGet(KEYS.GROUPS) || '[]'),
  saveGroup: (group: GroupChat) => {
    const groups = Storage.getGroups();
    safeSet(KEYS.GROUPS, JSON.stringify([...groups.filter(g => g.id !== group.id), group]));
  },

  getNotifications: (userId: string): AppNotification[] => {
    const all = JSON.parse(safeGet(KEYS.NOTIFICATIONS) || '[]');
    return all.filter((n: AppNotification) => n.userId === userId);
  },
  saveNotification: (notification: AppNotification) => {
    const all = JSON.parse(safeGet(KEYS.NOTIFICATIONS) || '[]');
    safeSet(KEYS.NOTIFICATIONS, JSON.stringify([notification, ...all]));
  },
  markNotificationsAsRead: (userId: string) => {
    const all = JSON.parse(safeGet(KEYS.NOTIFICATIONS) || '[]');
    const updated = all.map((n: AppNotification) => n.userId === userId ? { ...n, isRead: true } : n);
    safeSet(KEYS.NOTIFICATIONS, JSON.stringify(updated));
  },

  getAds: (): AdCampaign[] => JSON.parse(safeGet(KEYS.ADS) || '[]'),
  saveAd: (ad: AdCampaign) => {
    const ads = Storage.getAds();
    safeSet(KEYS.ADS, JSON.stringify([...ads.filter(a => a.id !== ad.id), ad]));
  },

  setSession: (userId: string | null) => safeSet(KEYS.SESSION, userId || ''),
  getSession: () => safeGet(KEYS.SESSION) || null
};
