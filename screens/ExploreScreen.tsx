
import React, { useState } from 'react';
import { User, Post, AppScreen } from '../types';
import { Storage } from '../services/storage';
import { NotificationService } from '../services/notificationService';

interface Props { 
  currentUser: User;
  setScreen: (s: AppScreen) => void;
}

const ExploreScreen: React.FC<Props> = ({ currentUser, setScreen }) => {
  const [search, setSearch] = useState('');
  const allUsers = Storage.getUsers();
  const allPosts = Storage.getPosts().filter(p => !p.isArchived);

  const filteredUsers = search 
    ? allUsers.filter(u => u.username.toLowerCase().includes(search.toLowerCase()) || u.name.toLowerCase().includes(search.toLowerCase()))
    : (currentUser.id === 'admin' ? allUsers : []);

  const handleFollow = (targetUser: User) => {
    // Logic to follow (simulated)
    NotificationService.notifyFollow(currentUser, targetUser);
    alert(`Agora você segue @${targetUser.username}`);
  };

  const trendingPosts = allPosts.sort((a, b) => b.likes.length - a.likes.length).slice(0, 15);

  return (
    <div className="h-full flex flex-col bg-white">
      <header className="px-4 py-3 sticky top-0 bg-white/90 backdrop-blur-md z-20">
        <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-2xl">
          <i className="fa-solid fa-magnifying-glass text-gray-400 text-xs"></i>
          <input 
            value={search} 
            onChange={e => setSearch(e.target.value)}
            placeholder="Pesquisar usuários no JPVano..." 
            className="bg-transparent flex-1 outline-none text-sm font-medium"
          />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        {search || currentUser.id === 'admin' ? (
          <div className="p-4 space-y-4">
            <h2 className="text-[10px] font-black uppercase text-gray-400 tracking-widest px-2">
              {currentUser.id === 'admin' && !search ? 'Todos os Usuários (Admin View)' : 'Resultados da Pesquisa'}
            </h2>
            {filteredUsers.length === 0 ? (
              <p className="text-center text-gray-400 text-xs py-10 font-medium">Nenhum usuário encontrado.</p>
            ) : (
              filteredUsers.map(u => (
                <div key={u.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center gap-3">
                    <img src={u.avatar} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-bold">{u.username}</p>
                      <p className="text-[10px] text-gray-400">{u.name}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleFollow(u)}
                    className="px-4 py-1.5 bg-black text-white rounded-lg text-[10px] font-black uppercase"
                  >
                    Seguir
                  </button>
                </div>
              ))
            )}
          </div>
        ) : (
          <>
            <div className="flex gap-2 p-4 overflow-x-auto no-scrollbar border-b border-gray-50">
               {['Explore', 'Reels', 'Música', 'Gaming', 'Brasil', 'Portugal', 'Tech'].map(cat => (
                 <span key={cat} className="px-4 py-1.5 bg-gray-50 rounded-full text-[10px] font-black uppercase border border-gray-200 shrink-0">
                   {cat}
                 </span>
               ))}
            </div>

            <div className="grid grid-cols-3 gap-0.5 mt-2">
              {trendingPosts.map((post, idx) => (
                <div key={post.id} className={`bg-gray-100 relative ${idx % 7 === 0 ? 'col-span-2 row-span-2 aspect-square' : 'aspect-square'}`}>
                   {post.media[0].type === 'image' ? (
                     <img src={post.media[0].url} className="w-full h-full object-cover" />
                   ) : (
                     <video src={post.media[0].url} className="w-full h-full object-cover" />
                   )}
                   {post.media[0].type === 'video' && <i className="fa-solid fa-play absolute top-2 right-2 text-white text-[10px]"></i>}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default ExploreScreen;
