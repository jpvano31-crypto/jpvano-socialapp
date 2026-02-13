
import React, { useRef, useState, useEffect } from 'react';
import { Post, User, Comment } from '../types';
import { Storage } from '../services/storage';
import { NotificationService } from '../services/notificationService';

interface Props {
  currentUser: User;
}

const ReelsScreen: React.FC<Props> = ({ currentUser }) => {
  const [reels, setReels] = useState<Post[]>([]);
  const [commentingReel, setCommentingReel] = useState<Post | null>(null);
  const [commentText, setCommentText] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const allPosts = Storage.getPosts();
    const filteredReels = allPosts.filter(p => p.isReel && !p.isArchived);
    setReels(filteredReels);
  }, []);

  const handleLike = (reel: Post) => {
    const liked = reel.likes.includes(currentUser.id);
    const newLikes = liked ? reel.likes.filter(uid => uid !== currentUser.id) : [...reel.likes, currentUser.id];
    
    if (!liked) {
      NotificationService.notifyLike(currentUser, reel.userId, reel.username);
    }

    const updatedPost = { ...reel, likes: newLikes };
    Storage.savePost(updatedPost);
    
    setReels(reels.map(r => r.id === reel.id ? updatedPost : r));
  };

  const handleAddComment = () => {
    if (!commentText.trim() || !commentingReel) return;

    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      username: currentUser.username,
      text: commentText,
      createdAt: new Date().toISOString()
    };

    const updatedReel = {
      ...commentingReel,
      comments: [...(commentingReel.comments || []), newComment]
    };

    Storage.savePost(updatedReel);
    NotificationService.notifyComment(currentUser, commentingReel.userId, commentText);
    
    setCommentText('');
    setCommentingReel(updatedReel);
    // Fix: replaced 'updatingReel' with 'updatedReel'
    setReels(reels.map(r => r.id === updatedReel.id ? updatedReel : r));
  };

  return (
    <div className="h-full w-full bg-black flex flex-col relative overflow-hidden">
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-scroll snap-y snap-mandatory no-scrollbar"
      >
        {reels.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-white p-8">
            <i className="fa-solid fa-clapperboard text-5xl mb-4 opacity-30"></i>
            <p className="text-sm font-bold opacity-50 uppercase tracking-widest text-center">Nenhum Reel disponível</p>
          </div>
        ) : (
          reels.map(reel => (
            <div key={reel.id} className="h-full w-full snap-start relative">
              <video 
                src={reel.media[0].url} 
                className="h-full w-full object-cover"
                autoPlay 
                loop 
                muted
                playsInline
              />
              
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 flex flex-col justify-end p-6">
                <div className="flex justify-between items-end">
                  <div className="flex-1 pr-12">
                    <div className="flex items-center gap-3 mb-4">
                      <img src={reel.userAvatar} className="w-10 h-10 rounded-full border-2 border-white" />
                      <p className="text-white font-black text-sm italic tracking-tighter">@{reel.username}</p>
                    </div>
                    <p className="text-white text-sm line-clamp-2 mb-3 leading-snug">{reel.caption}</p>
                    {reel.musicTitle && (
                      <div className="flex items-center gap-2 text-white/80">
                        <i className="fa-solid fa-music text-[10px] animate-bounce"></i>
                        <span className="text-[10px] font-bold truncate uppercase tracking-tighter">{reel.musicTitle}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-6 items-center text-white">
                    <button onClick={() => handleLike(reel)} className="flex flex-col items-center">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md transition-all active:scale-90 ${reel.likes.includes(currentUser.id) ? 'text-red-500 bg-red-500/20' : 'bg-white/10'}`}>
                        <i className="fa-solid fa-heart text-2xl"></i>
                      </div>
                      <span className="text-[10px] font-black mt-1">{reel.likes.length}</span>
                    </button>
                    
                    <button onClick={() => setCommentingReel(reel)} className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-md">
                        <i className="fa-solid fa-comment text-2xl"></i>
                      </div>
                      <span className="text-[10px] font-black mt-1">{reel.comments?.length || 0}</span>
                    </button>

                    <button onClick={() => alert("Compartilhado!")} className="flex flex-col items-center">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 backdrop-blur-md">
                        <i className="fa-solid fa-paper-plane text-xl"></i>
                      </div>
                    </button>

                    <div className="w-10 h-10 rounded-lg border-2 border-white overflow-hidden animate-spin-slow">
                       <img src={reel.userAvatar} className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {commentingReel && (
        <div className="fixed inset-0 z-50 flex items-end justify-center animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/40" onClick={() => setCommentingReel(null)}></div>
          <div className="relative w-full max-w-lg bg-white rounded-t-[32px] h-[60vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom-full duration-500">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3 mb-2"></div>
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-black text-xs uppercase tracking-widest text-gray-400">Comentários no Reel</h2>
              <button onClick={() => setCommentingReel(null)} className="text-gray-400"><i className="fa-solid fa-xmark text-lg"></i></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-4 no-scrollbar">
              {(!commentingReel.comments || commentingReel.comments.length === 0) ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-300">
                  <p className="text-[10px] font-black uppercase tracking-widest">Ninguém comentou ainda.</p>
                </div>
              ) : (
                commentingReel.comments.map(c => (
                  <div key={c.id} className="flex gap-3 items-start">
                    <img src={`https://ui-avatars.com/api/?name=${c.username}&background=000&color=fff`} className="w-7 h-7 rounded-full" />
                    <div className="flex-1">
                      <p className="text-xs">
                        <span className="font-black mr-2">@{c.username}</span>
                        <span className="text-gray-600">{c.text}</span>
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 border-t border-gray-100 bg-white">
              <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-2xl">
                <input 
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleAddComment()}
                  placeholder="Comentar..."
                  className="flex-1 bg-transparent outline-none text-xs font-medium px-2"
                />
                <button 
                  onClick={handleAddComment}
                  className="text-blue-500 font-black text-[10px] uppercase tracking-widest px-2"
                >
                  Enviar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReelsScreen;
