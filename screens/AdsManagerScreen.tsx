
import React, { useState } from 'react';
import { User, AdCampaign, Post } from '../types';
import { Storage } from '../services/storage';

interface Props { user: User; }

const AdsManagerScreen: React.FC<Props> = ({ user }) => {
  const [budget, setBudget] = useState(2);
  const [selectedPostId, setSelectedPostId] = useState('');
  const userPosts = Storage.getPosts().filter(p => p.userId === user.id);
  const activeAds = Storage.getAds().filter(a => a.userId === user.id);

  const COST_PER_VIEW = 0.05; // 5 centavos por view
  const estimatedViews = Math.floor(budget / COST_PER_VIEW);

  const handleCreateAd = () => {
    if (budget < 2) return;
    const newAd: AdCampaign = {
      id: Math.random().toString(36).substr(2, 9),
      postId: selectedPostId,
      userId: user.id,
      budgetTotal: budget,
      costPerView: COST_PER_VIEW,
      viewsTarget: estimatedViews,
      viewsDelivered: 0,
      status: 'active'
    };
    Storage.saveAd(newAd);
    alert('Campanha iniciada com sucesso!');
  };

  return (
    <div className="h-full flex flex-col bg-gray-50">
      <header className="p-4 bg-white border-b border-gray-100 flex items-center justify-between">
        <h1 className="font-bold text-lg">Impulsionar Post</h1>
        <i className="fa-solid fa-chart-line text-blue-500"></i>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <section className="bg-white p-6 rounded-3xl shadow-sm space-y-4 border border-gray-100">
          <h2 className="text-sm font-bold uppercase text-gray-400 tracking-widest">Nova Campanha</h2>
          
          <div>
            <label className="text-xs font-bold text-gray-500">Escolha o Post</label>
            <select 
              value={selectedPostId} 
              onChange={e => setSelectedPostId(e.target.value)}
              className="w-full mt-1 p-3 bg-gray-50 rounded-xl border-none outline-none text-sm"
            >
              <option value="">Selecionar um post...</option>
              {userPosts.map(p => <option key={p.id} value={p.id}>{p.caption.substring(0, 30)}...</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-gray-500">Orçamento (Mín R$ 2,00)</label>
            <input 
              type="number" 
              min="2" 
              value={budget} 
              onChange={e => setBudget(Number(e.target.value))}
              className="w-full mt-1 p-3 bg-gray-50 rounded-xl border-none outline-none text-sm font-bold"
            />
          </div>

          <div className="bg-blue-50 p-4 rounded-2xl flex items-center justify-between">
            <div className="text-blue-800">
              <p className="text-xs font-medium">Alcance Estimado</p>
              <p className="text-xl font-black">~ {estimatedViews} pessoas</p>
            </div>
            <i className="fa-solid fa-users text-blue-300 text-2xl"></i>
          </div>

          <button 
            disabled={!selectedPostId || budget < 2}
            onClick={handleCreateAd}
            className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 disabled:opacity-50"
          >
            Lançar Promoção
          </button>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase text-gray-400 px-2 tracking-widest">Minhas Campanhas</h2>
          {activeAds.length === 0 && <p className="text-center text-gray-400 text-xs py-8">Nenhuma campanha ativa.</p>}
          {activeAds.map(ad => (
            <div key={ad.id} className="bg-white p-4 rounded-2xl flex items-center justify-between border border-gray-100">
              <div>
                <p className="text-xs text-gray-400">ID: {ad.id}</p>
                <p className="font-bold">Investido: R$ {ad.budgetTotal.toFixed(2)}</p>
                <div className="w-32 h-2 bg-gray-100 rounded-full mt-2 overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${(ad.viewsDelivered / ad.viewsTarget) * 100}%` }}></div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-black text-gray-900">{ad.viewsDelivered}</p>
                <p className="text-[10px] font-bold text-gray-400 uppercase">Views Reais</p>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default AdsManagerScreen;
