
import React, { useState } from 'react';

interface Props {
  onComplete: (hotel: string) => void;
}

const HotelDiagnosis: React.FC<Props> = ({ onComplete }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState<any>(null);

  const startDiagnosis = () => {
    setAnalyzing(true);
    // Simulate API/Model logic
    setTimeout(() => {
      setSelectedHotel({
        name: 'fav TOKYO RYOGOKU',
        desc: '伝統とモダンが交差する街で、自分らしい休息を。キッチン完備の広々とした部屋で、暮らすような滞在を叶えます。',
        image: 'https://picsum.photos/seed/ryogoku/800/600',
        features: ['サウナ付きルーム', 'キッチン完備', '広々40平米以上']
      });
      setAnalyzing(false);
    }, 2000);
  };

  if (analyzing) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] p-8 text-center animate-fadeIn">
        <div className="w-20 h-20 relative mb-8">
           <div className="absolute inset-0 border-4 border-stone-200 rounded-full"></div>
           <div className="absolute inset-0 border-4 border-emerald-800 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <h2 className="text-xl font-bold mb-2">あなたに合う「fav」を選定中...</h2>
        <p className="text-stone-500 text-sm">これまでの回答から、最適な拠点を導き出しています。</p>
      </div>
    );
  }

  if (selectedHotel) {
    return (
      <div className="p-8 animate-fadeIn">
        <div className="rounded-3xl overflow-hidden shadow-2xl bg-white border border-stone-100 mb-8">
          <img src={selectedHotel.image} alt={selectedHotel.name} className="w-full h-56 object-cover" />
          <div className="p-6">
            <span className="text-[10px] fav-accent text-white px-2 py-1 rounded-full mb-3 inline-block">BEST MATCH</span>
            <h2 className="text-2xl font-bold mb-4">{selectedHotel.name}</h2>
            <p className="text-sm text-stone-600 leading-relaxed mb-6">{selectedHotel.desc}</p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedHotel.features.map((f: string) => (
                <span key={f} className="text-[10px] bg-stone-100 text-stone-600 px-3 py-1 rounded-full border border-stone-200">
                  #{f}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <button 
            onClick={() => onComplete(selectedHotel.name)}
            className="w-full bg-emerald-800 text-white py-4 rounded-full font-bold shadow-lg"
          >
            このホテルをマイリストに保存
          </button>
          <button 
            onClick={() => onComplete('Unknown')}
            className="w-full bg-stone-200 text-stone-700 py-4 rounded-full font-bold"
          >
            別のタイプも見る
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 text-center animate-fadeIn">
      <div className="mb-12 mt-12">
        <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
           <span className="text-4xl">🏨</span>
        </div>
        <h2 className="text-2xl font-bold mb-4">あなたにぴったりの<br />「fav」を見つけよう</h2>
        <p className="text-stone-500 text-sm leading-relaxed">
          全国に広がるfavの中から、<br />
          今のあなたの気分に最も近い拠点をご提案します。
        </p>
      </div>
      
      <button 
        onClick={startDiagnosis}
        className="w-full bg-emerald-800 text-white py-4 rounded-full font-bold shadow-xl active:scale-95 transition-all"
      >
        最終診断を開始する
      </button>
    </div>
  );
};

export default HotelDiagnosis;
