
import React, { useState, useRef } from 'react';
import { User, Country } from '../types';
import { Storage } from '../services/storage';

interface Props { onLogin: (user: User) => void; }

const AuthScreen: React.FC<Props> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [country, setCountry] = useState<Country>('Brasil');
  const [avatar, setAvatar] = useState<string>('');
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 100 * 1024 * 1024) {
        alert("A foto de perfil excede o limite de 100MB.");
        return;
      }
      const reader = new FileReader();
      reader.onload = (ev) => setAvatar(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAuth = () => {
    setError('');
    const users = Storage.getUsers();

    if (isLogin) {
      // Admin Logic
      if (email === 'jcodogn@gmail.com' && password === 'Pedro12@') {
        let admin = users.find(u => u.email === email);
        if (!admin) {
           admin = { id: 'admin', username: 'jpvano_admin', name: 'JP Vano Master', email, country: 'Brasil', bio: 'Platform Architect & Admin', avatar: 'https://picsum.photos/seed/admin/400', followers: [], following: [], isProfessional: true, createdAt: new Date().toISOString() };
           Storage.saveUser(admin);
        }
        onLogin(admin);
        return;
      }

      const user = users.find(u => (u.email === email || u.username === email) && u.password === password);
      if (user) onLogin(user);
      else setError('Usuário ou senha incorretos.');
    } else {
      if (!email || !password || !username) {
        setError('Preencha todos os campos obrigatórios.');
        return;
      }
      const exists = users.find(u => u.email === email || u.username === username);
      if (exists) {
        setError('Este usuário ou email já está em uso.');
        return;
      }

      const newUser: User = {
        id: 'u_' + Math.random().toString(36).substr(2, 9),
        username: username.replace(/\s/g, '').toLowerCase(),
        name: username,
        email,
        password,
        country,
        bio: `Explorando o JPVano em ${country} 🚀`,
        avatar: avatar || `https://ui-avatars.com/api/?name=${username}&background=fff&color=000`,
        followers: [],
        following: [],
        isProfessional: false,
        createdAt: new Date().toISOString()
      };
      Storage.saveUser(newUser);
      onLogin(newUser);
    }
  };

  return (
    <div className="h-full w-full p-8 flex flex-col justify-center bg-black overflow-y-auto no-scrollbar">
      <div className="text-center mb-10">
        <h1 className="text-6xl font-black italic tracking-tighter leading-none mb-2 text-white">JPVano</h1>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em]">Social Media Architecture</p>
      </div>

      <div className="space-y-4">
        {!isLogin && (
          <div className="flex flex-col items-center mb-6">
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="w-24 h-24 bg-zinc-900 rounded-full overflow-hidden border-2 border-dashed border-zinc-700 flex items-center justify-center relative group"
            >
              {avatar ? (
                <img src={avatar} className="w-full h-full object-cover" />
              ) : (
                <i className="fa-solid fa-camera text-zinc-600 text-xl"></i>
              )}
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <i className="fa-solid fa-plus text-white text-sm"></i>
              </div>
            </button>
            <span className="text-[10px] font-bold text-zinc-500 mt-2 uppercase tracking-widest">Foto de Perfil (Max 100MB)</span>
            <input type="file" ref={fileInputRef} hidden onChange={handleAvatarUpload} accept="image/*" />
          </div>
        )}

        <div className="space-y-3">
          {!isLogin && (
            <>
              <input 
                value={username} 
                onChange={e => setUsername(e.target.value)} 
                placeholder="Nome ou @username" 
                className="w-full p-4 bg-zinc-900 border-2 border-zinc-800 rounded-2xl focus:border-white outline-none transition-all text-sm font-medium text-white placeholder-zinc-600" 
              />
              <select 
                value={country} 
                onChange={e => setCountry(e.target.value as Country)} 
                className="w-full p-4 bg-zinc-900 border-2 border-zinc-800 rounded-2xl focus:border-white outline-none text-sm font-medium text-white appearance-none"
              >
                <option value="Brasil">Brasil 🇧🇷</option>
                <option value="Portugal">Portugal 🇵🇹</option>
                <option value="EUA">EUA 🇺🇸</option>
                <option value="Global">Global 🌐</option>
              </select>
            </>
          )}

          <input 
            value={email} 
            onChange={e => setEmail(e.target.value)} 
            placeholder="Email ou Usuário" 
            className="w-full p-4 bg-zinc-900 border-2 border-zinc-800 rounded-2xl focus:border-white outline-none transition-all text-sm font-medium text-white placeholder-zinc-600" 
          />
          <input 
            value={password} 
            type="password" 
            onChange={e => setPassword(e.target.value)} 
            placeholder="Senha" 
            className="w-full p-4 bg-zinc-900 border-2 border-zinc-800 rounded-2xl focus:border-white outline-none transition-all text-sm font-medium text-white placeholder-zinc-600" 
          />
        </div>
        
        {error && (
          <div className="bg-red-950/30 p-3 rounded-xl border border-red-900/50">
            <p className="text-red-500 text-[10px] font-black uppercase tracking-wider text-center">{error}</p>
          </div>
        )}

        <button 
          onClick={handleAuth} 
          className="w-full py-4 bg-white text-black rounded-2xl font-black text-sm uppercase tracking-widest shadow-[0_0_20px_rgba(255,255,255,0.1)] active:scale-95 transition-all mt-6"
        >
          {isLogin ? 'Entrar Agora' : 'Criar minha conta'}
        </button>

        <div className="relative py-8">
          <hr className="border-zinc-800" />
          <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-4 text-[10px] font-bold text-zinc-600">OU</span>
        </div>

        <p className="text-center text-zinc-500 text-xs font-medium">
          {isLogin ? 'Novo por aqui?' : 'Já faz parte da rede?'}
          <button onClick={() => setIsLogin(!isLogin)} className="ml-2 text-white font-black underline decoration-2 underline-offset-4">
            {isLogin ? 'Cadastre-se' : 'Entrar'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;
