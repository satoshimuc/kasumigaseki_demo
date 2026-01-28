
import React from 'react';
import { UserPreferences } from '../types';

interface Props {
  preferences: UserPreferences;
  onNext: () => void;
}

const MissionResult: React.FC<Props> = ({ preferences, onNext }) => {
  return (
    <div className="animate-fadeIn">
      <div className="p-8 bg-emerald-900 text-white pb-16">
        <h2 className="text-xs uppercase tracking-widest opacity-60 mb-2">Analysis Result</h2>
        <h1 className="text-3xl font-bold mb-6">あなたの旅タイプ</h1>
        
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
          <p className="text-lg font-medium mb-4">
            {preferences.companion}を大切にする<br />
            「{preferences.timing}」のエキスパート
          </p>
          <p className="text-sm opacity-80 leading-relaxed">
            あなたは、旅の目的を明確にしつつも、その場での出会いや余白を大切にするタイプです。
            favの広々としたキッチン付きルームは、あなたの理想を形にする最適なキャンバスになるでしょう。
          </p>
        </div>
      </div>

      <div className="p-8 -mt-8 bg-stone-50 rounded-t-3xl shadow-xl">
        <h3 className="font-bold text-stone-800 mb-4">他のメンバーのfav活用法</h3>
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-stone-100">
            <div className="w-12 h-12 rounded-full bg-stone-200 overflow-hidden shrink-0">
               <img src="https://picsum.photos/seed/user1/100/100" alt="user" />
            </div>
            <div>
              <p className="text-xs font-bold">20代後半・女性</p>
              <p className="text-[11px] text-stone-500">地元の市場で食材を買って、部屋のキッチンで女子会を楽しみました！</p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-stone-100">
            <div className="w-12 h-12 rounded-full bg-stone-200 overflow-hidden shrink-0">
               <img src="https://picsum.photos/seed/user2/100/100" alt="user" />
            </div>
            <div>
              <p className="text-xs font-bold">30代・リモートワーカー</p>
              <p className="text-[11px] text-stone-500">朝から晩まで集中して仕事をした後、サウナ付きルームで整うのが最高でした。</p>
            </div>
          </div>
        </div>

        <button 
          onClick={onNext}
          className="w-full fav-accent text-white py-4 rounded-full font-medium shadow-lg hover:brightness-110"
        >
          あなたに合う「fav」を診断する
        </button>
      </div>
    </div>
  );
};

export default MissionResult;
