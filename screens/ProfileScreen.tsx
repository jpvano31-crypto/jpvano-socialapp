
import React, { useRef } from 'react';
import { User, Post, AppScreen } from '../types';
import { Storage } from '../services/storage';

interface Props { 
  user: User; 
  onLogout: () => void; 
  setScreen: (s: AppScreen) => void;
}

const ProfileScreen: React.FC<Props> = ({ user, onLogout, setScreen }) => {
  const posts = Storage.getPosts().filter(p => p.userId === user.id && !p.isArchived);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUpdateAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 100 * 1024 * 1024) {
        alert("A foto de perfil excede o limite de 100MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => {
        const updatedUser = { ...user, avatar: ev.target?.result as string };
        Storage.saveUser(updatedUser);
        window.location.reload(); // Refresh to update UI
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <header className="px-6 py-4 flex items-center justify-between border-b border-gray-50">
        <div className="flex items-center gap-2">
          <i className="fa-solid fa-lock text-[10px] text-gray-400"></i>
          <h1 className="font-black text-xl italic tracking-tighter">JPVano</h1>
        </div>
        <div className="flex gap-6 text-xl items-center">
          <button onClick={() => setScreen(AppScreen.ARCHIVE)} className="text-gray-400 hover:text-black">
            <i className="fa-solid fa-clock-rotate-left text-lg"></i>
          </button>
          <button onClick={() => setScreen(AppScreen.ADS_MANAGER)} className="text-blue-500"><i className="fa-solid fa-chart-line text-lg"></i></button>
          <button onClick={onLogout} className="text-red-500"><i className="fa-solid fa-right-from-bracket text-lg"></i></button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="p-6 space-y-6">
          <div className="flex items-center gap-8">
            <div className="relative group">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-24 h-24 rounded-[32px] overflow-hidden border-2 border-gray-100 shadow-2xl shadow-gray-200 transition-transform active:scale-95"
              >
                <img src={user.avatar} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity rounded-[32px]">
                   <i className="fa-solid fa-camera text-white text-lg"></i>
                </div>
              </button>
              <input type="file" ref={fileInputRef} hidden onChange={handleUpdateAvatar} accept="image/*" />
              <div className="absolute -bottom-1 -right-1 bg-black text-white w-7 h-7 rounded-full flex items-center justify-center border-2 border-white text-[10px] shadow-lg">
                <i className="fa-solid fa-plus"></i>
              </div>
            </div>
            
            <div className="flex-1 grid grid-cols-3 gap-2">
              <div className="text-center">
                <p className="font-black text-lg leading-none">{posts.length}</p>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1">Posts</p>
              </div>
              <div className="text-center">
                <p className="font-black text-lg leading-none">{user.followers.length}</p>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1">Seguidores</p>
              </div>
              <div className="text-center">
                <p className="font-black text-lg leading-none">{user.following.length}</p>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter mt-1">Seguindo</p>
              </div>
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2">
               <h2 className="font-black text-sm">{user.name}</h2>
               {user.isProfessional && (
                 <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-[7px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                   Verified
                 </span>
               )}
            </div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">@{user.username} • {user.country}</p>
            <p className="text-sm text-gray-700 leading-snug pt-1 whitespace-pre-wrap">{user.bio}</p>
          </div>

          <div className="flex gap-2">
             <button className="flex-1 bg-gray-900 text-white py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-gray-100 active:scale-95 transition-all">Editar Perfil</button>
             <button onClick={() => setScreen(AppScreen.ADS_MANAGER)} className="flex-1 bg-blue-50 text-blue-600 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest active:scale-95 transition-all">Impulsionar</button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex border-t border-gray-100 mt-4">
          <div className="flex-1 py-4 text-center border-b-2 border-black">
            <i className="fa-solid fa-table-cells text-lg"></i>
          </div>
          <div className="flex-1 py-4 text-center text-gray-300">
            <i className="fa-solid fa-clapperboard text-lg"></i>
          </div>
          <div className="flex-1 py-4 text-center text-gray-300">
            <i className="fa-solid fa-tag text-lg"></i>
          </div>
        </div>

        {/* Grid Posts */}
        <div className="grid grid-cols-3 gap-0.5">
          {posts.map(post => (
            <div key={post.id} className="aspect-square bg-gray-50 relative group">
              <img src={post.media[0].url} className="w-full h-full object-cover" />
              {post.media[0].type === 'video' && <i className="fa-solid fa-play absolute top-2 right-2 text-white text-[10px] shadow-sm"></i>}
              {post.isPromoted && <div className="absolute inset-0 bg-blue-600/10 border-2 border-blue-500/30"></div>}
            </div>
          ))}
          {posts.length === 0 && (
             <div className="col-span-3 py-24 text-center space-y-3 flex flex-col items-center opacity-30">
                <div className="w-16 h-16 rounded-full border-2 border-dashed border-black flex items-center justify-center">
                  <i className="fa-solid fa-camera text-2xl"></i>
                </div>
                <p className="text-[10px] font-black uppercase tracking-widest">Nenhuma publicação ainda</p>
             </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileScreen;
