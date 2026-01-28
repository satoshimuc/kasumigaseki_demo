
import React, { useState } from 'react';

interface Props {
  onReturn: () => void;
}

const PostStay: React.FC<Props> = ({ onReturn }) => {
  const [mode, setMode] = useState<'SURVEY' | 'GACHA' | 'COMPLETE'>('SURVEY');
  const [gachaResult, setGachaResult] = useState<string | null>(null);

  const handleSurveySubmit = () => {
    setMode('GACHA');
  };

  const playGacha = () => {
    const results = ['500円OFFクーポン', 'ワンドリンク無料券', '次回ルームアップグレード', 'オリジナルアメニティ'];
    const random = results[Math.floor(Math.random() * results.length)];
    setGachaResult(random);
    setMode('COMPLETE');
  };

  return (
    <div className="p-8 animate-fadeIn flex flex-col items-center justify-center min-h-[70vh]">
      {mode === 'SURVEY' && (
        <div className="w-full text-center">
          <div className="text-4xl mb-6">📝</div>
          <h2 className="text-2xl font-bold mb-4">宿泊はいかがでしたか？</h2>
          <p className="text-stone-500 text-sm mb-8 leading-relaxed">
            今回の滞在で感じたことを教えてください。<br />
            回答後、ハズレなしのガチャに挑戦できます。
          </p>
          
          <div className="space-y-6 mb-12">
             <div className="flex justify-center gap-4">
                {['😞', '😐', '🙂', '😊', '🤩'].map(emoji => (
                  <button key={emoji} className="text-3xl hover:scale-125 transition-transform p-2 bg-white rounded-full shadow-sm">
                    {emoji}
                  </button>
                ))}
             </div>
             <textarea 
               className="w-full p-4 border border-stone-200 rounded-xl text-sm h-32" 
               placeholder="ご自由にお書きください（任意）"
             ></textarea>
          </div>

          <button 
            onClick={handleSurveySubmit}
            className="w-full fav-accent text-white py-4 rounded-full font-bold shadow-lg"
          >
            回答してガチャを回す
          </button>
        </div>
      )}

      {mode === 'GACHA' && (
        <div className="text-center">
          <div className="w-48 h-48 bg-stone-100 rounded-full border-8 border-emerald-800 flex items-center justify-center text-6xl mx-auto mb-12 relative animate-bounce">
             🎁
             <div className="absolute inset-0 border-4 border-white rounded-full"></div>
          </div>
          <h2 className="text-2xl font-bold mb-4">宿泊特典ガチャ！</h2>
          <p className="text-stone-500 text-sm mb-12">
            ボタンをタップして特典を確定させてください。
          </p>
          <button 
            onClick={playGacha}
            className="w-full fav-accent text-white py-4 rounded-full font-bold shadow-xl active:scale-95"
          >
            今すぐ引く
          </button>
        </div>
      )}

      {mode === 'COMPLETE' && (
        <div className="text-center animate-fadeIn">
          <div className="text-5xl mb-6">🎉</div>
          <h2 className="text-xs text-stone-400 font-bold uppercase tracking-widest mb-2">Congratulations!</h2>
          <h3 className="text-3xl font-bold mb-8">{gachaResult}</h3>
          
          <div className="bg-white p-6 rounded-3xl border border-stone-100 shadow-md mb-12">
             <p className="text-xs text-stone-500 leading-relaxed">
               こちらの特典は、次回以降のfav全店舗でご利用いただけます。
               有効期限：2025年12月末日まで
             </p>
          </div>

          <button 
            onClick={onReturn}
            className="w-full bg-stone-900 text-white py-4 rounded-full font-bold"
          >
            ダッシュボードへ戻る
          </button>
        </div>
      )}
    </div>
  );
};

export default PostStay;
