
import React, { useState, useEffect } from 'react';
import { AppScreen, User, Post } from './types';
import { Storage } from './services/storage';
import { NotificationService } from './services/notificationService';
import { MOCK_POSTS, MOCK_USERS } from './constants';
import SplashScreen from './screens/SplashScreen';
import AuthScreen from './screens/AuthScreen';
import FeedScreen from './screens/FeedScreen';
import ProfileScreen from './screens/ProfileScreen';
import CreatePostScreen from './screens/CreatePostScreen';
import AIScreen from './screens/AIScreen';
import DMScreen from './screens/DMScreen';
import AdsManagerScreen from './screens/AdsManagerScreen';
import ArchiveScreen from './screens/ArchiveScreen';
import ExploreScreen from './screens/ExploreScreen';
import ReelsScreen from './screens/ReelsScreen';
import NotificationScreen from './screens/NotificationScreen';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.SPLASH);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [allPosts, setAllPosts] = useState<Post[]>([]);

  useEffect(() => {
    // Inicialização da "Rede Social de Verdade"
    const existingPosts = Storage.getPosts();
    const existingUsers = Storage.getUsers();

    if (existingPosts.length === 0) {
      MOCK_POSTS.forEach(p => Storage.savePost(p));
    }
    if (existingUsers.length === 0) {
      MOCK_USERS.forEach(u => Storage.saveUser(u));
    }

    NotificationService.requestPermission();
    
    const sessionId = Storage.getSession();
    const users = Storage.getUsers();
    
    if (sessionId) {
      const user = users.find(u => u.id === sessionId);
      if (user) {
        setCurrentUser(user);
        if (screen === AppScreen.SPLASH) {
          setTimeout(() => setScreen(AppScreen.FEED), 2500);
        }
      } else {
        if (screen === AppScreen.SPLASH) {
          setTimeout(() => setScreen(AppScreen.AUTH), 2500);
        }
      }
    } else {
      if (screen === AppScreen.SPLASH) {
        setTimeout(() => setScreen(AppScreen.AUTH), 2500);
      }
    }
    
    setAllPosts(Storage.getPosts());
  }, [screen]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    Storage.setSession(user.id);
    setScreen(AppScreen.FEED);
  };

  const handleLogout = () => {
    Storage.setSession(null);
    setCurrentUser(null);
    setScreen(AppScreen.AUTH);
  };

  const refreshPosts = () => {
    setAllPosts(Storage.getPosts());
  };

  const renderScreen = () => {
    if (!currentUser && screen !== AppScreen.SPLASH && screen !== AppScreen.AUTH) return <AuthScreen onLogin={handleLogin} />;

    switch (screen) {
      case AppScreen.SPLASH: return <SplashScreen />;
      case AppScreen.AUTH: return <AuthScreen onLogin={handleLogin} />;
      case AppScreen.FEED: return <FeedScreen currentUser={currentUser!} posts={allPosts} setScreen={setScreen} onRefresh={refreshPosts} />;
      case AppScreen.EXPLORE: return <ExploreScreen currentUser={currentUser!} setScreen={setScreen} />;
      case AppScreen.REELS: return <ReelsScreen currentUser={currentUser!} />;
      case AppScreen.NOTIFICATIONS: return <NotificationScreen currentUser={currentUser!} onBack={() => setScreen(AppScreen.FEED)} />;
      case AppScreen.PROFILE: return <ProfileScreen user={currentUser!} onLogout={handleLogout} setScreen={setScreen} />;
      case AppScreen.CREATE: return <CreatePostScreen user={currentUser!} onComplete={() => { refreshPosts(); setScreen(AppScreen.FEED); }} />;
      case AppScreen.AI_BOT: return <AIScreen user={currentUser!} />;
      case AppScreen.DM: return <DMScreen currentUser={currentUser!} />;
      case AppScreen.ADS_MANAGER: return <AdsManagerScreen user={currentUser!} />;
      case AppScreen.ARCHIVE: return <ArchiveScreen user={currentUser!} onBack={() => setScreen(AppScreen.PROFILE)} onRefresh={refreshPosts} />;
      default: return <FeedScreen currentUser={currentUser!} posts={allPosts} setScreen={setScreen} onRefresh={refreshPosts} />;
    }
  };

  return (
    <div className="iphone-frame flex flex-col bg-black">
      <div className="iphone-notch"></div>
      <main className="flex-1 overflow-hidden relative">
        {renderScreen()}
      </main>

      {currentUser && screen !== AppScreen.AUTH && screen !== AppScreen.SPLASH && (
        <nav className={`h-[72px] flex items-center justify-around pb-6 transition-all duration-500 ${screen === AppScreen.REELS ? 'bg-black border-white/5' : 'bg-white/80 backdrop-blur-xl border-t border-gray-100'}`}>
          <button onClick={() => setScreen(AppScreen.FEED)} className={`flex flex-col items-center gap-1 transition-all ${screen === AppScreen.FEED ? 'scale-110 text-black' : (screen === AppScreen.REELS ? 'text-white/40' : 'text-gray-300')}`}>
            <i className={`text-xl ${screen === AppScreen.FEED ? "fa-solid fa-house" : "fa-regular fa-house"}`}></i>
            <span className="text-[8px] font-black uppercase tracking-widest">Feed</span>
          </button>
          
          <button onClick={() => setScreen(AppScreen.EXPLORE)} className={`flex flex-col items-center gap-1 transition-all ${screen === AppScreen.EXPLORE ? 'scale-110 text-black' : (screen === AppScreen.REELS ? 'text-white/40' : 'text-gray-300')}`}>
            <i className="fa-solid fa-magnifying-glass text-xl"></i>
            <span className="text-[8px] font-black uppercase tracking-widest">Explore</span>
          </button>

          <button onClick={() => setScreen(AppScreen.CREATE)} className="relative -top-2">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl transition-transform active:scale-90 ${screen === AppScreen.REELS ? 'bg-white text-black' : 'bg-black text-white'}`}>
              <i className="fa-solid fa-plus text-xl"></i>
            </div>
          </button>

          <button onClick={() => setScreen(AppScreen.REELS)} className={`flex flex-col items-center gap-1 transition-all ${screen === AppScreen.REELS ? 'scale-110 text-white' : 'text-gray-300'}`}>
            <i className="fa-solid fa-clapperboard text-xl"></i>
            <span className="text-[8px] font-black uppercase tracking-widest">Reels</span>
          </button>

          <button onClick={() => setScreen(AppScreen.PROFILE)} className={`w-9 h-9 rounded-xl border-2 transition-all p-[2px] ${[AppScreen.PROFILE, AppScreen.ARCHIVE].includes(screen) ? 'border-black rotate-3' : 'border-gray-100'}`}>
            <img src={currentUser.avatar} className="w-full h-full rounded-lg object-cover" />
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
