
import React, { useState, useEffect } from 'react';
import { Post, User, AppScreen, Country, Story, Comment } from '../types';
import { Storage } from '../services/storage';
import { NotificationService } from '../services/notificationService';
import { MOCK_STORIES } from '../constants';

interface Props { 
  currentUser: User; 
  posts: Post[]; 
  setScreen: (s: AppScreen) => void;
  onRefresh: () => void;
}

const FeedScreen: React.FC<Props> = ({ currentUser, posts, setScreen, onRefresh }) => {
  const [filter, setFilter] = useState<Country>('Global');
  const [activeMenuPost, setActiveMenuPost] = useState<string | null>(null);
  const [hasUnread, setHasUnread] = useState(false);
  const [activeStory, setActiveStory] = useState<Story | null>(null);
  const [commentingPost, setCommentingPost] = useState<Post | null>(null);
  const [commentText, setCommentText] = useState('');
  
  useEffect(() => {
    const unread = Storage.getNotifications(currentUser.id).some(n => !n.isRead);
    setHasUnread(unread);
  }, [posts, currentUser.id]);

  const filteredPosts = posts
    .filter(p => !p.isArchived)
    .filter(p => filter === 'Global' ? true : p.country === filter)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  const handleLike = (postId: string) => {
    const updated = posts.map(p => {
      if (p.id === postId) {
        const liked = p.likes.includes(currentUser.id);
        if (!liked) {
          NotificationService.notifyLike(currentUser, p.userId, p.username);
        }
        return { 
          ...p, 
          likes: liked ? p.likes.filter(id => id !== currentUser.id) : [...p.likes, currentUser.id] 
        };
      }
      return p;
    });
    const target = updated.find(u => u.id === postId);
    if (target) Storage.savePost(target);
    onRefresh();
  };

  const handleAddComment = () => {
    if (!commentText.trim() || !commentingPost) return;

    const newComment: Comment = {
      id: Math.random().toString(36).substr(2, 9),
      userId: currentUser.id,
      username: currentUser.username,
      text: commentText,
      createdAt: new Date().toISOString()
    };

    const updatedPost = {
      ...commentingPost,
      comments: [...(commentingPost.comments || []), newComment]
    };

    Storage.savePost(updatedPost);
    NotificationService.notifyComment(currentUser, commentingPost.userId, commentText);
    
    setCommentText('');
    setCommentingPost(updatedPost);
    onRefresh();
  };

  return (
    <div className="h-full flex flex-col bg-white relative">
      <header className="px-4 py-3 flex items-center justify-between sticky top-0 bg-white/95 backdrop-blur-md z-40 border-b border-gray-50">
        <h1 className="text-2xl font-black italic tracking-tighter bg-gradient-to-r from-black to-gray-500 bg-clip-text text-transparent">JPVano</h1>
        <div className="flex items-center gap-5">
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value as Country)}
            className="text-[10px] font-black uppercase tracking-widest bg-gray-100 px-3 py-1.5 rounded-full border-none outline-none appearance-none cursor-pointer hover:bg-gray-200 transition-colors"
          >
            <option value="Global">🌎 Global</option>
            <option value="Brasil">🇧🇷 Brasil</option>
            <option value="Portugal">🇵🇹 Portugal</option>
            <option value="EUA">🇺🇸 EUA</option>
          </select>
          <button onClick={() => setScreen(AppScreen.NOTIFICATIONS)} className="relative">
             <i className="fa-regular fa-heart text-xl"></i>
             {hasUnread && <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>}
          </button>
          <button onClick={() => setScreen(AppScreen.DM)} className="relative">
            <i className="fa-regular fa-paper-plane text-xl"></i>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar pb-10">
        {/* Stories */}
        <div className="flex gap-4 p-4 overflow-x-auto no-scrollbar bg-white">
          <div className="flex flex-col items-center gap-1.5 shrink-0">
             <div className="w-[72px] h-[72px] rounded-full p-[3px] bg-gray-100">
               <div className="w-full h-full rounded-full border-[3px] border-white overflow-hidden bg-gray-50 flex items-center justify-center relative">
                 <img src={currentUser.avatar} className="w-full h-full object-cover opacity-50" />
                 <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
                   <i className="fa-solid fa-plus text-black text-xs"></i>
                 </div>
               </div>
             </div>
             <span className="text-[9px] font-bold text-gray-400 uppercase tracking-tighter">Meu Story</span>
          </div>
          {MOCK_STORIES.map(story => (
            <button key={story.id} onClick={() => setActiveStory(story)} className="flex flex-col items-center gap-1.5 shrink-0 group">
               <div className={`w-[72px] h-[72px] rounded-full p-[3px] transition-transform active:scale-90 ${story.isRead ? 'bg-gray-200' : 'bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-600'}`}>
                 <div className="w-full h-full rounded-full border-[3px] border-white overflow-hidden bg-white shadow-inner">
                   <img src={story.userAvatar} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                 </div>
               </div>
               <span className="text-[9px] font-black text-gray-900 uppercase tracking-tighter truncate w-16">{story.username}</span>
            </button>
          ))}
        </div>

        {filteredPosts.map(post => (
          <article key={post.id} className="mb-4 bg-white border-b border-gray-50">
            <div className="px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full p-[2px] bg-gradient-to-tr from-gray-100 to-gray-200">
                  <img src={post.userAvatar} className="w-full h-full rounded-full border-2 border-white object-cover" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-xs font-black text-gray-900 leading-none">{post.username}</p>
                    {post.isPromoted && <i className="fa-solid fa-circle-check text-blue-500 text-[10px]"></i>}
                  </div>
                  <p className="text-[9px] font-bold text-gray-400 mt-1 uppercase tracking-tighter">{post.country}</p>
                </div>
              </div>
            </div>

            <div className="w-full aspect-square bg-gray-50 relative group overflow-hidden" onDoubleClick={() => handleLike(post.id)}>
              {post.media[0].type === 'image' ? (
                <img src={post.media[0].url} className="w-full h-full object-cover" />
              ) : (
                <video src={post.media[0].url} autoPlay muted loop className="w-full h-full object-cover" />
              )}
            </div>

            <div className="px-4 py-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex gap-6 items-center">
                  <button onClick={() => handleLike(post.id)}>
                    <i className={`${post.likes.includes(currentUser.id) ? 'fa-solid fa-heart text-red-500' : 'fa-regular fa-heart'} text-2xl`}></i>
                  </button>
                  <button onClick={() => setCommentingPost(post)}>
                    <i className="fa-regular fa-comment text-2xl"></i>
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-black">{post.likes.length.toLocaleString()} curtidas</p>
                <p className="text-xs">
                  <span className="font-black mr-2">@{post.username}</span>
                  <span className="text-gray-700">{post.caption}</span>
                </p>
                {post.comments && post.comments.length > 0 && (
                  <button onClick={() => setCommentingPost(post)} className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter block mt-2">
                    Ver todos os {post.comments.length} comentários
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Comentários Bottom Sheet Overlay */}
      {commentingPost && (
        <div className="fixed inset-0 z-50 flex items-end justify-center animate-in fade-in duration-300">
          <div className="absolute inset-0 bg-black/60" onClick={() => setCommentingPost(null)}></div>
          <div className="relative w-full max-w-lg bg-white rounded-t-[32px] h-[70vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom-full duration-500">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3 mb-2"></div>
            <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-black text-sm uppercase tracking-widest">Comentários</h2>
              <button onClick={() => setCommentingPost(null)} className="text-gray-400"><i className="fa-solid fa-xmark text-lg"></i></button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {(!commentingPost.comments || commentingPost.comments.length === 0) ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-300">
                  <i className="fa-regular fa-comment-dots text-5xl mb-4 opacity-20"></i>
                  <p className="text-xs font-black uppercase tracking-widest">Seja o primeiro a comentar</p>
                </div>
              ) : (
                commentingPost.comments.map(c => (
                  <div key={c.id} className="flex gap-3">
                    <img src={`https://ui-avatars.com/api/?name=${c.username}&background=random`} className="w-8 h-8 rounded-full" />
                    <div className="flex-1">
                      <p className="text-xs leading-relaxed">
                        <span className="font-black mr-2">@{c.username}</span>
                        <span className="text-gray-700">{c.text}</span>
                      </p>
                      <p className="text-[8px] font-bold text-gray-400 mt-1 uppercase tracking-tighter">
                        {new Date(c.createdAt).toLocaleDateString()} • Responder
                      </p>
                    </div>
                    <button className="text-gray-300 text-[10px]"><i className="fa-regular fa-heart"></i></button>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 border-t border-gray-100 bg-white">
              <div className="flex items-center gap-3 bg-gray-50 p-2 rounded-2xl border border-gray-100">
                <img src={currentUser.avatar} className="w-8 h-8 rounded-full" />
                <input 
                  value={commentText}
                  onChange={e => setCommentText(e.target.value)}
                  onKeyPress={e => e.key === 'Enter' && handleAddComment()}
                  placeholder="Adicionar comentário..."
                  className="flex-1 bg-transparent outline-none text-xs font-medium"
                />
                <button 
                  onClick={handleAddComment}
                  disabled={!commentText.trim()}
                  className="text-blue-500 font-black text-[10px] uppercase tracking-widest disabled:opacity-30 px-2"
                >
                  Postar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Story Viewer Overlay (Existing) */}
      {activeStory && (
        <div className="fixed inset-0 z-[100] bg-black flex flex-col animate-in fade-in duration-300">
          <div className="absolute top-2 inset-x-2 h-1 flex gap-1 z-50">
             <div className="flex-1 h-full bg-white/30 rounded-full overflow-hidden">
                <div className="h-full bg-white animate-[story-progress_5s_linear_forwards]" onAnimationEnd={() => setActiveStory(null)}></div>
             </div>
          </div>
          <div className="p-6 flex items-center justify-between absolute top-6 inset-x-0 z-50">
            <div className="flex items-center gap-3">
              <img src={activeStory.userAvatar} className="w-9 h-9 rounded-full border-2 border-white/80" />
              <span className="text-white text-xs font-black">@{activeStory.username}</span>
            </div>
            <button onClick={() => setActiveStory(null)} className="text-white text-3xl p-2"><i className="fa-solid fa-xmark"></i></button>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <img src={activeStory.mediaUrl} className="max-w-full max-h-full object-contain" />
          </div>
        </div>
      )}

      <style>{`
        @keyframes story-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default FeedScreen;
