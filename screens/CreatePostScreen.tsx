
import React, { useState, useRef } from 'react';
import { User, Post, Country } from '../types';
import { Storage } from '../services/storage';
import { NotificationService } from '../services/notificationService';

interface Props { user: User; onComplete: () => void; }

const CreatePostScreen: React.FC<Props> = ({ user, onComplete }) => {
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'image' | 'video'>('image');
  const [isReel, setIsReel] = useState(false);
  const [musicTitle, setMusicTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [filter, setFilter] = useState('none');
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const FILTERS = [
    { name: 'Normal', value: 'none' },
    { name: 'Noir', value: 'grayscale(100%)' },
    { name: 'Sepia', value: 'sepia(80%)' },
    { name: 'Vintage', value: 'contrast(120%) brightness(90%) sepia(20%)' }
  ];

  const MOCK_MUSIC = [
    "Vano Beats Vol 1", "Social Revolution", "Android Night", "Architecture Synth"
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 100 * 1024 * 1024) {
        alert("Arquivo excede o limite de 100MB.");
        return;
      }
      setLoading(true);
      const reader = new FileReader();
      reader.onload = (ev) => {
        setMediaUrl(ev.target?.result as string);
        const type = file.type.startsWith('video') ? 'video' : 'image';
        setMediaType(type);
        if (type === 'video') setIsReel(true);
        setLoading(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    if (!mediaUrl) return;
    const newPost: Post = {
      id: Math.random().toString(36).substr(2, 9),
      userId: user.id,
      username: user.username,
      userAvatar: user.avatar,
      media: [{ url: mediaUrl, type: mediaType }],
      caption,
      likes: [],
      comments: [],
      country: user.country,
      tags: caption.match(/#\w+/g) || [],
      isReel: isReel,
      musicTitle: isReel ? (musicTitle || MOCK_MUSIC[0]) : undefined,
      createdAt: new Date().toISOString()
    };
    Storage.savePost(newPost);
    
    // Notify "followers" (mock behavior for the prototype)
    // In a real app, this would happen on the server.
    // For this prototype, we simulate a system notification.
    NotificationService.send({
      id: 'post_notif_' + newPost.id,
      userId: user.id, // Notifying yourself just to see it work in the prototype
      fromUserId: user.id,
      fromUsername: user.username,
      fromUserAvatar: user.avatar,
      type: 'post',
      message: `Sua nova publicação foi ao ar com sucesso!`,
      isRead: false,
      timestamp: new Date().toISOString()
    });

    onComplete();
  };

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      <header className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
        <button onClick={onComplete} className="text-sm font-medium">Cancelar</button>
        <h1 className="font-bold">Nova Publicação</h1>
        <button onClick={handlePost} disabled={!mediaUrl} className="text-blue-500 font-bold disabled:opacity-30">Compartilhar</button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 no-scrollbar">
        <div className="flex gap-2 p-1 bg-gray-100 rounded-xl mb-4">
           <button onClick={() => setIsReel(false)} className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${!isReel ? 'bg-white shadow-sm' : 'text-gray-400'}`}>Postagem</button>
           <button onClick={() => setIsReel(true)} className={`flex-1 py-2 text-[10px] font-black uppercase rounded-lg transition-all ${isReel ? 'bg-white shadow-sm' : 'text-gray-400'}`}>Reel</button>
        </div>

        <div className={`bg-gray-50 rounded-2xl overflow-hidden flex items-center justify-center border-2 border-dashed border-gray-200 relative ${isReel ? 'aspect-[9/16]' : 'aspect-square'}`}>
          {mediaUrl ? (
             mediaType === 'image' ? (
               <img src={mediaUrl} style={{ filter }} className="w-full h-full object-cover" />
             ) : (
               <video src={mediaUrl} controls className="w-full h-full object-cover" />
             )
          ) : (
            <button onClick={() => fileInputRef.current?.click()} className="flex flex-col items-center text-gray-400">
              <i className={`fa-solid ${isReel ? 'fa-clapperboard' : 'fa-camera'} text-4xl mb-2`}></i>
              <span className="text-xs font-bold">Upload {isReel ? 'Video' : 'Media'}</span>
            </button>
          )}
          <input type="file" ref={fileInputRef} hidden onChange={handleFileUpload} accept={isReel ? "video/*" : "image/*,video/*"} />
          {loading && <div className="absolute inset-0 bg-white/80 flex items-center justify-center z-10"><i className="fa-solid fa-spinner fa-spin text-2xl"></i></div>}
        </div>

        {mediaUrl && mediaType === 'image' && (
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            {FILTERS.map(f => (
              <button key={f.name} onClick={() => setFilter(f.value)} className="flex flex-col items-center gap-1 shrink-0">
                <div className="w-16 h-16 rounded-lg bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
                  <img src={mediaUrl} style={{ filter: f.value }} className="w-full h-full object-cover" />
                </div>
                <span className="text-[10px] font-bold">{f.name}</span>
              </button>
            ))}
          </div>
        )}

        {isReel && mediaUrl && (
           <div className="space-y-3">
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Escolher Trilha Sonora</label>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {MOCK_MUSIC.map(m => (
                  <button 
                    key={m} 
                    onClick={() => setMusicTitle(m)} 
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all shrink-0 ${musicTitle === m ? 'bg-black text-white border-black' : 'bg-gray-50 border-gray-100 text-gray-500'}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
           </div>
        )}

        <textarea 
          value={caption} 
          onChange={e => setCaption(e.target.value)} 
          placeholder="Escreva uma legenda..."
          className="w-full h-24 p-4 bg-gray-50 rounded-xl outline-none resize-none text-sm"
        />
      </div>
    </div>
  );
};

export default CreatePostScreen;
