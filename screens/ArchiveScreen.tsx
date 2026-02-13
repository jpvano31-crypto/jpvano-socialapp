
import React from 'react';
import { Post, User } from '../types';
import { Storage } from '../services/storage';

interface Props {
  user: User;
  onBack: () => void;
  onRefresh: () => void;
}

const ArchiveScreen: React.FC<Props> = ({ user, onBack, onRefresh }) => {
  const archivedPosts = Storage.getPosts().filter(p => p.userId === user.id && p.isArchived);

  const handleUnarchive = (post: Post) => {
    const updatedPost = { ...post, isArchived: false };
    Storage.savePost(updatedPost);
    onRefresh();
  };

  return (
    <div className="h-full flex flex-col bg-white">
      <header className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="text-xl">
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <h1 className="font-bold text-lg">Arquivo</h1>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="p-4 bg-gray-50 border-b border-gray-100 mb-2">
          <p className="text-xs text-gray-500 font-medium">Somente você pode ver os posts arquivados aqui. Eles não aparecem no seu perfil.</p>
        </div>

        {archivedPosts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-gray-300 gap-4">
            <div className="w-20 h-20 rounded-full border-2 border-gray-100 flex items-center justify-center">
              <i className="fa-solid fa-box-archive text-3xl"></i>
            </div>
            <p className="text-sm font-bold">Nenhuma publicação arquivada</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 p-4">
            {archivedPosts.map(post => (
              <div key={post.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm flex">
                <div className="w-24 h-24 shrink-0 bg-gray-50">
                  {post.media[0].type === 'image' ? (
                    <img src={post.media[0].url} className="w-full h-full object-cover" />
                  ) : (
                    <video src={post.media[0].url} className="w-full h-full object-cover" />
                  )}
                </div>
                <div className="p-3 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-gray-600 line-clamp-2">{post.caption || 'Sem legenda'}</p>
                  <div className="flex justify-end">
                    <button 
                      onClick={() => handleUnarchive(post)}
                      className="px-4 py-1.5 bg-black text-white rounded-lg text-[10px] font-black uppercase tracking-widest"
                    >
                      Mostrar no perfil
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ArchiveScreen;
