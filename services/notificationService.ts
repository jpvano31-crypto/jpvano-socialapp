
import { AppNotification, User } from '../types';
import { Storage } from './storage';

export const NotificationService = {
  requestPermission: async () => {
    if ('Notification' in window) {
      const permission = await Notification.requestPermission();
      console.log('Notification permission:', permission);
    }
  },

  send: (notification: AppNotification) => {
    // 1. Save to internal database
    Storage.saveNotification(notification);

    // 2. Show system notification if permitted
    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        new Notification(`JPVano: @${notification.fromUsername}`, {
          body: notification.message,
          icon: notification.fromUserAvatar || '/favicon.ico'
        });
      } catch (e) {
        console.error('Failed to show system notification:', e);
      }
    }
  },

  notifyFollow: (currentUser: User, targetUser: User) => {
    if (currentUser.id === targetUser.id) return;
    NotificationService.send({
      id: 'notif_' + Math.random().toString(36).substr(2, 9),
      userId: targetUser.id,
      fromUserId: currentUser.id,
      fromUsername: currentUser.username,
      fromUserAvatar: currentUser.avatar,
      type: 'follow',
      message: 'começou a seguir você.',
      isRead: false,
      timestamp: new Date().toISOString()
    });
  },

  notifyLike: (currentUser: User, postOwnerId: string, postOwnerUsername: string) => {
    if (currentUser.id === postOwnerId) return;
    NotificationService.send({
      id: 'notif_' + Math.random().toString(36).substr(2, 9),
      userId: postOwnerId,
      fromUserId: currentUser.id,
      fromUsername: currentUser.username,
      fromUserAvatar: currentUser.avatar,
      type: 'like',
      message: 'curtiu sua publicação.',
      isRead: false,
      timestamp: new Date().toISOString()
    });
  },

  notifyComment: (currentUser: User, postOwnerId: string, text: string) => {
    if (currentUser.id === postOwnerId) return;
    NotificationService.send({
      id: 'notif_' + Math.random().toString(36).substr(2, 9),
      userId: postOwnerId,
      fromUserId: currentUser.id,
      fromUsername: currentUser.username,
      fromUserAvatar: currentUser.avatar,
      type: 'comment',
      message: `comentou: "${text.substring(0, 30)}${text.length > 30 ? '...' : ''}"`,
      isRead: false,
      timestamp: new Date().toISOString()
    });
  },

  notifyShare: (currentUser: User, postOwnerId: string) => {
    if (currentUser.id === postOwnerId) return;
    NotificationService.send({
      id: 'notif_' + Math.random().toString(36).substr(2, 9),
      userId: postOwnerId,
      fromUserId: currentUser.id,
      fromUsername: currentUser.username,
      fromUserAvatar: currentUser.avatar,
      type: 'share',
      message: 'compartilhou sua publicação.',
      isRead: false,
      timestamp: new Date().toISOString()
    });
  },

  notifyNewPost: (user: User) => {
    // In a real app, this would notify all followers. 
    // Here we simulate a system confirmation for the user who posted.
    NotificationService.send({
      id: 'notif_' + Math.random().toString(36).substr(2, 9),
      userId: user.id, 
      fromUserId: user.id,
      fromUsername: 'JPVano System',
      fromUserAvatar: 'https://ui-avatars.com/api/?name=JP&background=000&color=fff',
      type: 'post',
      message: 'Sua nova publicação está online!',
      isRead: false,
      timestamp: new Date().toISOString()
    });
  }
};
