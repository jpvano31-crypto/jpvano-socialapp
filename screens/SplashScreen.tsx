
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center bg-white">
      <div className="relative">
        <div className="w-24 h-24 bg-black rounded-[2rem] flex items-center justify-center shadow-2xl transform rotate-3 animate-bounce">
          <span className="text-white text-4xl font-black italic tracking-tighter">JP</span>
        </div>
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full border-4 border-white"></div>
      </div>
      <h1 className="mt-8 text-4xl font-black tracking-tighter text-gray-900 italic">JPVano</h1>
      <p className="mt-2 text-gray-400 font-bold uppercase tracking-[0.3em] text-[10px]">Premium Social</p>
      
      <div className="absolute bottom-16 flex flex-col items-center opacity-50">
        <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">powered by</span>
        <span className="text-sm font-black text-black">VANO ARCHITECTURE</span>
      </div>
    </div>
  );
};

export default SplashScreen;
