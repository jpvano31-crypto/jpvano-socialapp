
import React, { useEffect, useState } from 'react';
import { User, AppNotification } from '../types';
import { Storage } from '../services/storage';

interface Props {
  currentUser: User;
  onBack: () => void;
}

const NotificationScreen: React.FC<Props> = ({ currentUser, onBack }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);

  useEffect(() => {
    setNotifications(Storage.getNotifications(currentUser.id));
    Storage.markNotificationsAsRead(currentUser.id);
  }, [currentUser.id]);

  const getIcon = (type: string) => {
    switch(type) {
      case 'follow': return 'fa-user-plus text-blue-500';
      case 'like': return 'fa-heart text-red-500';
      case 'comment': return 'fa-comment text-green-500';
      case 'share': return 'fa-paper-plane text-purple-500';
      case 'post': return 'fa-square-plus text-black';
      default: return 'fa-bell text-gray-400';
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <header className="px-4 py-4 flex items-center gap-4 border-b border-gray-100">
        <button onClick={onBack} className="text-xl">
          <i className="fa-solid fa-chevron-left"></i>
        </button>
        <h1 className="font-black text-xl italic tracking-tighter">Atividade</h1>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-gray-300 gap-4">
             <div className="w-20 h-20 rounded-full border-2 border-gray-50 flex items-center justify-center">
               <i className="fa-regular fa-heart text-3xl"></i>
             </div>
             <p className="text-xs font-black uppercase tracking-widest">Sem atividades recentes</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {notifications.map(n => (
              <div key={n.id} className={`p-4 flex items-center justify-between transition-colors ${!n.isRead ? 'bg-blue-50/30' : ''}`}>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img src={n.fromUserAvatar} className="w-12 h-12 rounded-full border border-gray-100 object-cover" />
                    <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-white rounded-full flex items-center justify-center shadow-sm">
                      <i className={`fa-solid ${getIcon(n.type)} text-[8px]`}></i>
                    </div>
                  </div>
                  <div className="text-xs flex-1">
                    <p className="leading-tight">
                      <span className="font-black">@{n.fromUsername}</span>{' '}
                      <span className="text-gray-600">{n.message}</span>
                    </p>
                    <p className="text-[10px] text-gray-400 font-bold mt-1 uppercase tracking-tighter">
                      {new Date(n.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                {n.type === 'follow' && (
                   <button className="px-4 py-1.5 bg-black text-white rounded-lg text-[10px] font-black uppercase tracking-widest ml-2 shrink-0">Seguir</button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationScreen;
