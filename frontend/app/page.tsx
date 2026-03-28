'use client';

import React, { useState } from 'react';
import CameraUpload from '@/components/CameraUpload';
import DiseaseResultCard from '@/components/DiseaseResultCard';
import WeatherDashboard from '@/components/WeatherDashboard';
import MarketPrices from '@/components/MarketPrices';
import ChatInterface from '@/components/ChatInterface';
import { Home, Camera, CloudSun, TrendingUp, MessageCircle, User } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [diseaseResult, setDiseaseResult] = useState<any>(null);

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="flex flex-col gap-8 pb-32">
            <div className="bg-green-700 p-8 rounded-b-[3rem] text-white shadow-xl -mx-4 mb-4">
              <h1 className="text-4xl font-extrabold tracking-tight">Welcome, Farmer!</h1>
              <p className="text-xl opacity-80 mt-2 font-medium">How can we help you today?</p>
            </div>
            <WeatherDashboard />
            <div className="bg-white p-6 rounded-3xl shadow-lg flex items-center justify-between border-l-8 border-blue-500">
              <div>
                <h3 className="text-2xl font-bold text-gray-800">Quick Identification</h3>
                <p className="text-gray-500 text-lg">Spot crop issues early</p>
              </div>
              <button
                onClick={() => setActiveTab('camera')}
                className="bg-blue-600 text-white p-5 rounded-2xl hover:scale-110 active:scale-90 transition-transform shadow-md"
              >
                <Camera className="w-10 h-10" />
              </button>
            </div>
          </div>
        );
      case 'camera':
        return (
          <div className="flex flex-col items-center gap-8 pb-32">
             <h2 className="text-3xl font-extrabold text-gray-800 self-start px-2">Disease Detection</h2>
             {!diseaseResult ? (
               <CameraUpload onResult={(res) => setDiseaseResult(res)} />
             ) : (
               <div className="flex flex-col items-center gap-6 w-full">
                 <DiseaseResultCard result={diseaseResult} />
                 <button
                   onClick={() => setDiseaseResult(null)}
                   className="text-blue-600 font-bold text-xl bg-blue-50 px-8 py-3 rounded-full active:scale-95 transition-all shadow-sm"
                 >
                   Scan Another Plant
                 </button>
               </div>
             )}
          </div>
        );
      case 'weather':
        return <div className="pb-32"><WeatherDashboard /></div>;
      case 'market':
        return <div className="pb-32"><MarketPrices /></div>;
      case 'chat':
        return <div className="pb-32"><ChatInterface /></div>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-green-200">
      <main className="max-w-md mx-auto p-4 min-h-screen relative overflow-x-hidden">
        {renderContent()}
      </main>

      {/* Navigation Bar - Farmer friendly with large buttons */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 p-3 pb-8 flex justify-around items-center shadow-[0_-10px_25px_-5px_rgba(0,0,0,0.1)] rounded-t-[2.5rem] z-50">
        <NavButton active={activeTab === 'home'} onClick={() => setActiveTab('home')} icon={<Home />} label="Home" />
        <NavButton active={activeTab === 'camera'} onClick={() => {setActiveTab('camera'); setDiseaseResult(null);}} icon={<Camera />} label="Scan" />
        <NavButton active={activeTab === 'market'} onClick={() => setActiveTab('market')} icon={<TrendingUp />} label="Market" />
        <NavButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={<MessageCircle />} label="Chat" />
      </nav>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: any) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all active:scale-90 ${active ? 'bg-green-50 text-green-700' : 'text-gray-400'}`}
    >
      {React.cloneElement(icon, { className: `w-8 h-8 ${active ? 'fill-green-700/10' : ''}` })}
      <span className={`text-xs font-bold uppercase tracking-widest ${active ? 'opacity-100' : 'opacity-60'}`}>{label}</span>
      {active && <div className="w-1.5 h-1.5 bg-green-600 rounded-full animate-pulse shadow-sm shadow-green-400" />}
    </button>
  );
}
