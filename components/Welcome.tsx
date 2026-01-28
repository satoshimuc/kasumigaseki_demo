
import React from 'react';

interface Props {
  onStart: () => void;
}

const Welcome: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="animate-fadeIn">
      <div className="relative h-96 overflow-hidden">
        <img 
          src="https://picsum.photos/seed/fav1/800/1200" 
          alt="Luxury Hotel Room" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30 flex items-end p-8">
          <div>
            <h1 className="text-white text-3xl font-bold leading-tight mb-2">
              「またね」と言える<br />場所を見つける旅。
            </h1>
            <p className="text-white text-sm opacity-90 font-light">
              今すぐ予約しなくて大丈夫。<br />
              あなたの理想の過ごし方を教えてください。
            </p>
          </div>
        </div>
      </div>

      <div className="p-8">
        <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl mb-8">
          <h2 className="fav-text-accent font-bold mb-1">まずはミッションに参加しましょう</h2>
          <p className="text-stone-600 text-xs leading-relaxed">
            3つの質問に答えるだけで、あなたの旅のスタイルに合わせた「fav」の楽しみ方を提案します。
          </p>
        </div>

        <button 
          onClick={onStart}
          className="w-full fav-accent text-white py-4 rounded-full font-medium shadow-xl active:scale-95 transition-transform"
        >
          ミッションを開始する
        </button>

        <p className="text-center mt-6 text-stone-400 text-xs italic">
          あなたにぴったりのホテルをストック。
        </p>
      </div>
    </div>
  );
};

export default Welcome;
