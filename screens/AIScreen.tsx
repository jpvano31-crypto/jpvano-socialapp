
import React, { useState } from 'react';
import { User } from '../types';
import { GoogleGenAI } from "@google/genai";

const AIScreen: React.FC<{ user: User }> = ({ user }) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const askAI = async () => {
    if (!prompt) return;
    setLoading(true);
    // Initialize GoogleGenAI right before making an API call
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    try {
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Você é JPVano AI, o assistente oficial da rede social JPVano X. O usuário ${user.username} (de ${user.country}) perguntou: ${prompt}`,
      });
      setResponse(result.text || "Ops, não consegui gerar uma resposta.");
    } catch (e) {
      setResponse('Ops, estou ocupado processando milhões de dados. Tente em breve!');
    }
    setLoading(false);
  };

  return (
    <div className="h-full flex flex-col bg-purple-50">
      <header className="p-6 bg-gradient-to-br from-purple-600 to-indigo-700 text-white rounded-b-[40px] shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-white/20 rounded-3xl backdrop-blur-md flex items-center justify-center border border-white/30">
            <i className="fa-solid fa-robot text-3xl"></i>
          </div>
          <div>
            <h1 className="text-2xl font-black tracking-tight italic">JPVano AI</h1>
            <p className="text-xs text-purple-100">Inteligência a serviço do seu perfil</p>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {!response && !loading && (
          <div className="grid grid-cols-2 gap-4">
             {['Sugestão de Legenda', 'Hashtags em Alta', 'Como crescer no Brasil?', 'Gerar Ideia de Reel'].map(t => (
               <button key={t} onClick={() => setPrompt(t)} className="bg-white p-4 rounded-2xl shadow-sm text-left border border-purple-100 hover:border-purple-300 transition">
                 <p className="text-xs font-bold text-purple-700">{t}</p>
                 <i className="fa-solid fa-arrow-right text-[10px] mt-2 text-gray-300"></i>
               </button>
             ))}
          </div>
        )}

        {loading && (
          <div className="flex flex-col items-center justify-center py-10 gap-3">
             <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
             <p className="text-purple-600 font-bold text-sm">Processando rede neural...</p>
          </div>
        )}

        {response && (
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-purple-100 leading-relaxed text-sm text-gray-700">
             <div className="flex justify-between items-start mb-4">
                <span className="bg-purple-600 text-[10px] text-white font-black px-2 py-1 rounded uppercase">Resposta</span>
                <button onClick={() => setResponse('')} className="text-gray-300 hover:text-red-500"><i className="fa-solid fa-rotate-left"></i></button>
             </div>
             {response}
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-purple-100">
        <div className="flex gap-2 bg-gray-50 p-2 rounded-2xl border border-purple-50">
          <input 
            value={prompt} 
            onChange={e => setPrompt(e.target.value)}
            placeholder="Pergunte qualquer coisa ao BOT..." 
            className="flex-1 bg-transparent px-3 outline-none text-sm"
          />
          <button onClick={askAI} className="w-12 h-12 bg-purple-600 text-white rounded-xl shadow-lg shadow-purple-100 active:scale-90 transition">
            <i className="fa-solid fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIScreen;
