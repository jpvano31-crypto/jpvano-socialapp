
import React, { useState, useEffect, useRef } from 'react';
import { User, Message, GroupChat } from '../types';
import { Storage } from '../services/storage';

interface Props { currentUser: User; }

const DMScreen: React.FC<Props> = ({ currentUser }) => {
  const [selectedChat, setSelectedChat] = useState<{ type: 'user' | 'group', data: User | GroupChat } | null>(null);
  const [text, setText] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [groups, setGroups] = useState<GroupChat[]>([]);
  const [isCreatingGroup, setIsCreatingGroup] = useState(false);
  const [groupName, setGroupName] = useState('');
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  const allUsers = Storage.getUsers().filter(u => u.id !== currentUser.id);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages(Storage.getMessages());
    setGroups(Storage.getGroups().filter(g => g.memberIds.includes(currentUser.id)));
    const interval = setInterval(() => {
      setMessages(Storage.getMessages());
      setGroups(Storage.getGroups().filter(g => g.memberIds.includes(currentUser.id)));
    }, 3000);
    return () => clearInterval(interval);
  }, [currentUser.id]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, selectedChat]);

  const handleSend = (media?: { url: string, type: 'image' | 'video' | 'audio' }) => {
    if ((!text && !media) || !selectedChat) return;
    const msg: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: currentUser.id,
      receiverId: selectedChat.data.id,
      text: text || undefined,
      mediaUrl: media?.url,
      mediaType: media?.type,
      isRead: false,
      timestamp: new Date().toISOString()
    };
    Storage.saveMessage(msg);
    setText('');
    setMessages([...messages, msg]);
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const type = file.type.startsWith('video') ? 'video' : file.type.startsWith('audio') ? 'audio' : 'image';
        handleSend({ url: ev.target?.result as string, type });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateGroup = () => {
    if (!groupName || selectedMembers.length === 0) return;
    const newGroup: GroupChat = {
      id: 'g_' + Math.random().toString(36).substr(2, 9),
      name: groupName,
      avatar: `https://ui-avatars.com/api/?name=${groupName}&background=random`,
      memberIds: [currentUser.id, ...selectedMembers],
      createdAt: new Date().toISOString()
    };
    Storage.saveGroup(newGroup);
    setGroups([...groups, newGroup]);
    setIsCreatingGroup(false);
    setSelectedChat({ type: 'group', data: newGroup });
  };

  const chatMessages = messages.filter(m => {
    if (!selectedChat) return false;
    if (selectedChat.type === 'user') {
      return (m.senderId === currentUser.id && m.receiverId === selectedChat.data.id) ||
             (m.senderId === selectedChat.data.id && m.receiverId === currentUser.id);
    } else {
      return m.receiverId === selectedChat.data.id;
    }
  });

  const filteredGroups = groups.filter(g => g.name.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredUsers = allUsers.filter(u => 
    u.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
    u.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-full flex flex-col bg-white overflow-hidden">
      {!selectedChat && !isCreatingGroup && (
        <>
          <header className="p-4 border-b border-gray-100 flex items-center justify-between sticky top-0 bg-white z-20">
            <h1 className="font-black text-xl tracking-tighter italic">Mensagens</h1>
            <button onClick={() => setIsCreatingGroup(true)} className="w-10 h-10 bg-black text-white rounded-full flex items-center justify-center shadow-lg shadow-gray-200 active:scale-95 transition-all">
               <i className="fa-solid fa-users-viewfinder"></i>
            </button>
          </header>
          
          <div className="px-4 py-2 sticky top-[73px] bg-white z-20 border-b border-gray-50">
            <div className="flex items-center gap-2 bg-gray-100 px-4 py-2.5 rounded-2xl">
              <i className="fa-solid fa-magnifying-glass text-gray-400 text-xs"></i>
              <input 
                value={searchTerm} 
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Pesquisar conversa..." 
                className="bg-transparent flex-1 outline-none text-sm font-medium placeholder-gray-400"
              />
              {searchTerm && (
                <button onClick={() => setSearchTerm('')}>
                  <i className="fa-solid fa-circle-xmark text-gray-300 hover:text-gray-400"></i>
                </button>
              )}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto no-scrollbar">
            <div className="p-4 space-y-6">
               {(filteredGroups.length > 0) && (
                 <div className="space-y-2">
                   <h2 className="text-[10px] font-black uppercase text-gray-400 tracking-widest px-2">Grupos</h2>
                   <div className="space-y-1">
                     {filteredGroups.map(g => (
                       <button key={g.id} onClick={() => setSelectedChat({ type: 'group', data: g })} className="w-full p-3 flex items-center gap-4 hover:bg-gray-50 rounded-2xl transition">
                          <img src={g.avatar} className="w-14 h-14 rounded-2xl border-2 border-white shadow-sm object-cover" />
                          <div className="text-left flex-1">
                             <p className="font-bold text-sm text-gray-900">{g.name}</p>
                             <p className="text-[10px] text-gray-400 font-medium">{g.memberIds.length} participantes</p>
                          </div>
                       </button>
                     ))}
                   </div>
                 </div>
               )}

               <div className="space-y-2">
                 <h2 className="text-[10px] font-black uppercase text-gray-400 tracking-widest px-2">
                   {searchTerm ? 'Resultados da Pesquisa' : 'Conversas'}
                 </h2>
                 <div className="space-y-1">
                   {filteredUsers.length > 0 ? (
                     filteredUsers.map(u => (
                        <button key={u.id} onClick={() => setSelectedChat({ type: 'user', data: u })} className="w-full p-3 flex items-center gap-4 hover:bg-gray-50 rounded-2xl transition">
                           <div className="relative">
                             <img src={u.avatar} className="w-14 h-14 rounded-full border border-gray-100 object-cover" />
                             <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-white"></div>
                           </div>
                           <div className="text-left flex-1">
                              <p className="font-bold text-sm text-gray-900">@{u.username}</p>
                              <p className="text-[10px] text-gray-400 truncate w-40">{u.name}</p>
                           </div>
                        </button>
                     ))
                   ) : searchTerm && filteredGroups.length === 0 ? (
                     <div className="py-10 text-center">
                        <i className="fa-solid fa-magnifying-glass text-gray-100 text-4xl mb-4"></i>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-300">Nenhuma conversa encontrada</p>
                     </div>
                   ) : null}
                 </div>
               </div>
            </div>
          </div>
        </>
      )}

      {isCreatingGroup && (
        <>
          <header className="p-4 border-b border-gray-100 flex items-center justify-between bg-white z-10">
            <button onClick={() => setIsCreatingGroup(false)} className="text-xs font-bold uppercase text-gray-400">Voltar</button>
            <h1 className="font-black text-sm uppercase">Novo Grupo</h1>
            <button onClick={handleCreateGroup} className="text-blue-500 font-bold text-xs uppercase">Criar</button>
          </header>
          <div className="p-4 space-y-4 flex-1 overflow-y-auto no-scrollbar">
             <div className="space-y-2">
               <label className="text-[10px] font-black uppercase text-gray-400 px-2 tracking-widest">Identificação</label>
               <input value={groupName} onChange={e => setGroupName(e.target.value)} placeholder="Dê um nome ao grupo..." className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-100 outline-none font-bold text-sm" />
             </div>
             
             <h2 className="text-[10px] font-black uppercase text-gray-400 tracking-widest mt-6 px-2">Selecionar Integrantes</h2>
             <div className="space-y-2">
               {allUsers.map(u => (
                  <button 
                    key={u.id} 
                    onClick={() => selectedMembers.includes(u.id) ? setSelectedMembers(selectedMembers.filter(id => id !== u.id)) : setSelectedMembers([...selectedMembers, u.id])}
                    className={`w-full p-4 flex items-center gap-4 rounded-2xl transition-all duration-300 ${selectedMembers.includes(u.id) ? 'bg-blue-50/50 border-blue-200 border' : 'bg-white border border-gray-50 shadow-sm'}`}
                  >
                     <img src={u.avatar} className="w-10 h-10 rounded-full object-cover" />
                     <p className="font-bold text-sm flex-1 text-left">{u.username}</p>
                     {selectedMembers.includes(u.id) ? (
                       <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-[10px]">
                         <i className="fa-solid fa-check"></i>
                       </div>
                     ) : (
                       <div className="w-6 h-6 border-2 border-gray-200 rounded-full"></div>
                     )}
                  </button>
               ))}
             </div>
          </div>
        </>
      )}

      {selectedChat && (
        <>
          <header className="p-4 border-b border-gray-100 flex items-center gap-4 bg-white/95 backdrop-blur-md z-10">
            <button onClick={() => setSelectedChat(null)} className="text-xl p-2 -ml-2"><i className="fa-solid fa-chevron-left"></i></button>
            <img src={selectedChat.type === 'user' ? (selectedChat.data as User).avatar : (selectedChat.data as GroupChat).avatar} className="w-10 h-10 rounded-full object-cover" />
            <div className="text-left">
               <p className="font-bold text-sm leading-none mb-1">{selectedChat.type === 'user' ? (selectedChat.data as User).username : (selectedChat.data as GroupChat).name}</p>
               <div className="flex items-center gap-1.5">
                 <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                 <p className="text-[8px] text-gray-400 font-black uppercase tracking-widest">Online</p>
               </div>
            </div>
            <div className="flex-1 flex justify-end gap-4 text-gray-400">
               <i className="fa-solid fa-phone"></i>
               <i className="fa-solid fa-video"></i>
            </div>
          </header>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 no-scrollbar bg-gray-50/50">
             {chatMessages.length === 0 && (
               <div className="h-full flex flex-col items-center justify-center text-gray-300 py-10">
                 <i className="fa-regular fa-comments text-4xl mb-4 opacity-20"></i>
                 <p className="text-[10px] font-black uppercase tracking-widest text-center">Nenhuma mensagem ainda.<br/>Inicie o papo agora!</p>
               </div>
             )}
             {chatMessages.map(m => (
               <div key={m.id} className={`flex flex-col ${m.senderId === currentUser.id ? 'items-end' : 'items-start'}`}>
                  {selectedChat.type === 'group' && m.senderId !== currentUser.id && (
                    <span className="text-[8px] font-black text-gray-400 mb-1 ml-1 uppercase">@{Storage.getUsers().find(u => u.id === m.senderId)?.username}</span>
                  )}
                  <div className={`max-w-[80%] p-3.5 rounded-2xl shadow-sm ${m.senderId === currentUser.id ? 'bg-black text-white rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none border border-gray-100'}`}>
                    {m.mediaUrl && (
                      <div className="mb-2 rounded-xl overflow-hidden bg-black/5">
                        {m.mediaType === 'image' && <img src={m.mediaUrl} className="w-full object-cover max-h-60" />}
                        {m.mediaType === 'video' && <video src={m.mediaUrl} controls className="w-full" />}
                        {m.mediaType === 'audio' && (
                          <div className="p-3 bg-gray-100 rounded-xl flex items-center gap-3">
                            <i className="fa-solid fa-microphone text-blue-500"></i>
                            <audio src={m.mediaUrl} controls className="w-40 scale-90 origin-left" />
                          </div>
                        )}
                      </div>
                    )}
                    {m.text && <p className="text-sm font-medium leading-relaxed">{m.text}</p>}
                    <p className={`text-[8px] mt-1.5 opacity-40 text-right ${m.senderId === currentUser.id ? 'text-white' : 'text-gray-400'}`}>
                       {new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
               </div>
             ))}
          </div>

          <div className="p-4 border-t border-gray-100 bg-white space-y-4">
             <div className="flex gap-2 items-end">
                <button onClick={() => fileInputRef.current?.click()} className="w-12 h-12 bg-gray-50 text-gray-400 rounded-2xl flex items-center justify-center active:scale-90 transition-all border border-gray-100">
                   <i className="fa-solid fa-camera"></i>
                </button>
                <div className="flex-1 relative">
                  <textarea 
                    rows={1}
                    value={text} 
                    onChange={e => setText(e.target.value)} 
                    onKeyPress={e => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleSend())}
                    placeholder="Mensagem..." 
                    className="w-full p-3.5 bg-gray-50 rounded-2xl outline-none text-sm font-medium border border-gray-100 resize-none max-h-32" 
                  />
                </div>
                {text.trim() || fileInputRef.current?.files?.length ? (
                  <button onClick={() => handleSend()} className="w-12 h-12 bg-black text-white rounded-2xl flex items-center justify-center active:scale-95 transition-all shadow-xl shadow-gray-200">
                     <i className="fa-solid fa-paper-plane text-sm"></i>
                  </button>
                ) : (
                  <button className="w-12 h-12 bg-blue-500 text-white rounded-2xl flex items-center justify-center active:scale-95 transition-all shadow-xl shadow-blue-100">
                     <i className="fa-solid fa-microphone text-sm"></i>
                  </button>
                )}
             </div>
             <input type="file" ref={fileInputRef} hidden onChange={handleMediaUpload} accept="image/*,video/*,audio/*" />
          </div>
        </>
      )}
    </div>
  );
};

export default DMScreen;
