
import React, { useState } from 'react';
import { AppScreen } from '../types';
import { getArchitectureInsights } from '../services/geminiService';

interface Props {
  navigateTo: (screen: AppScreen) => void;
}

const DocsScreen: React.FC<Props> = ({ navigateTo }) => {
  const [insight, setInsight] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsight = async (topic: string) => {
    setLoading(true);
    const result = await getArchitectureInsights(topic);
    setInsight(result);
    setLoading(false);
  };

  return (
    <div className="h-full flex flex-col bg-blue-50">
      <header className="px-4 py-4 bg-blue-600 text-white shadow-lg flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">Documentação JPVano</h1>
          <p className="text-xs opacity-80">Arquitetura de Rede Social Senior</p>
        </div>
        <button onClick={() => navigateTo(AppScreen.FEED)} className="text-xl">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* 1. Arquitetura */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100">
          <h2 className="text-blue-600 font-bold mb-3 flex items-center gap-2">
            <i className="fa-solid fa-layer-group"></i>
            Arquitetura do App Android
          </h2>
          <div className="space-y-4 text-sm text-gray-700">
            <p>Usaremos <strong>Clean Architecture</strong> (Arquitetura Limpa), dividindo o app em 3 camadas:</p>
            <ul className="list-disc ml-5 space-y-2">
              <li><strong>Data:</strong> Cuida do banco de dados (Room) e chamadas de API (Retrofit).</li>
              <li><strong>Domain:</strong> Onde fica a "regrinha de negócio" (ex: lógica de seguir alguém).</li>
              <li><strong>Presentation:</strong> O que o usuário vê (Jetpack Compose ou XML), usando o padrão <strong>MVVM</strong>.</li>
            </ul>
          </div>
        </section>

        {/* 2. Estrutura de Dados */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100">
          <h2 className="text-blue-600 font-bold mb-3 flex items-center gap-2">
            <i className="fa-solid fa-database"></i>
            Estrutura de Dados (Database)
          </h2>
          <div className="bg-gray-900 text-green-400 p-3 rounded-lg text-xs font-mono overflow-x-auto">
            <pre>{`User {
  id: String,
  username: String,
  followers: List<String>,
  bio: String
}

Post {
  id: String,
  creator_id: String,
  media_url: String,
  likes_count: Int
}`}</pre>
          </div>
        </section>

        {/* 3. Lógica do Feed */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100">
          <h2 className="text-blue-600 font-bold mb-3 flex items-center gap-2">
            <i className="fa-solid fa-brain"></i>
            Lógica do Feed Inteligente
          </h2>
          <p className="text-sm text-gray-700 mb-4">
            O feed não é só ordem cronológica. Ele usa um <strong>Algoritmo de Engajamento</strong>:
          </p>
          <div className="grid grid-cols-2 gap-2 text-[11px]">
            <div className="bg-blue-50 p-2 rounded-lg border border-blue-100">
              <span className="font-bold">Prioridade 1:</span> Posts de quem você interage mais.
            </div>
            <div className="bg-blue-50 p-2 rounded-lg border border-blue-100">
              <span className="font-bold">Prioridade 2:</span> Posts com alto volume de likes recentes.
            </div>
          </div>
        </section>

        {/* 4. IA Insights */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100">
          <h2 className="text-blue-600 font-bold mb-3">Assistente de Arquitetura</h2>
          <p className="text-xs text-gray-500 mb-3">Dúvidas sobre como começar? Clique em um tópico:</p>
          <div className="flex flex-wrap gap-2 mb-4">
            {['Injeção de Dependência', 'Jetpack Compose', 'Notificações Push'].map(topic => (
              <button 
                key={topic}
                onClick={() => fetchInsight(topic)}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold hover:bg-blue-200"
              >
                {topic}
              </button>
            ))}
          </div>
          
          {loading && <div className="animate-pulse text-blue-600 text-sm italic">Consultando Gemini AI...</div>}
          
          {insight && (
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-100 text-sm italic text-gray-700 leading-relaxed">
              {insight}
            </div>
          )}
        </section>

        {/* 5. Monetização */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-blue-100 mb-8">
          <h2 className="text-green-600 font-bold mb-3 flex items-center gap-2">
            <i className="fa-solid fa-coins"></i>
            Plano de Monetização
          </h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <i className="fa-solid fa-rectangle-ad"></i>
              </div>
              <div>
                <p className="text-sm font-bold">Ads no Feed</p>
                <p className="text-xs text-gray-500">Google AdMob ou parcerias diretas.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <i className="fa-solid fa-check-double"></i>
              </div>
              <div>
                <p className="text-sm font-bold">Verified Badges</p>
                <p className="text-xs text-gray-500">Assinatura mensal para autenticidade.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DocsScreen;
