
import React from 'react';

interface Props {
  status: any;
  onCheckIn: () => void;
}

const Dashboard: React.FC<Props> = ({ status, onCheckIn }) => {
  return (
    <div className="animate-fadeIn">
      {/* Hero / Points Card */}
      <div className="p-6 bg-stone-900 text-white m-4 rounded-3xl shadow-xl">
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-xs opacity-60 uppercase tracking-widest mb-1">Current Points</p>
            <p className="text-4xl font-bold font-mono">{status.points}<span className="text-xs ml-2 opacity-60">pts</span></p>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-xl">
            ✨
          </div>
        </div>
        
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] opacity-60">
            <span>Next Reward</span>
            <span>200 pts</span>
          </div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full" style={{ width: `${(status.points / 200) * 100}%` }}></div>
          </div>
        </div>
      </div>

      {/* Tags Section */}
      <div className="px-6 mb-8">
        <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Your Interest Stock</h3>
        <div className="flex flex-wrap gap-2">
          {status.tags.map((tag: string, i: number) => (
            <span key={i} className="text-[10px] bg-white border border-stone-200 text-stone-600 px-3 py-1 rounded-lg">
              {tag}
            </span>
          ))}
          {status.tags.length === 0 && <span className="text-xs text-stone-400">旅の履歴はまだありません。</span>}
        </div>
      </div>

      {/* Engagement Missions */}
      <div className="px-6 mb-8">
        <h3 className="text-xs font-bold text-stone-400 uppercase tracking-widest mb-3">Today's Mission</h3>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-stone-100 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-xl">📸</div>
              <div>
                <p className="text-xs font-bold">理想の朝食を投稿</p>
                <p className="text-[10px] text-stone-400">+20 pts</p>
              </div>
            </div>
            <button className="text-[10px] fav-accent text-white px-4 py-1.5 rounded-full font-bold">挑戦</button>
          </div>

          <div className="bg-white p-4 rounded-2xl border border-stone-100 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-xl">🎟</div>
              <div>
                <p className="text-xs font-bold">デイリーガチャ</p>
                <p className="text-[10px] text-stone-400">1回無料</p>
              </div>
            </div>
            <button className="text-[10px] fav-accent text-white px-4 py-1.5 rounded-full font-bold">回す</button>
          </div>
        </div>
      </div>

      {/* Simulation: Check-in button (usually triggered by QR at the hotel) */}
      <div className="px-6 mt-12 pb-12">
        <div className="p-6 bg-emerald-50 border border-dashed border-emerald-300 rounded-3xl text-center">
          <p className="text-xs text-emerald-800 mb-4 font-medium italic">「宿泊者限定コンテンツ」</p>
          <p className="text-stone-500 text-[11px] mb-6 leading-relaxed">
            実際にfavへ宿泊された方は、こちらのボタンから限定ガチャやアンケートへ参加できます。
          </p>
          <button 
            onClick={onCheckIn}
            className="w-full bg-white border border-emerald-800 text-emerald-800 py-3 rounded-xl text-xs font-bold"
          >
            宿泊後の体験（デモ用）
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
