
import React, { useState } from 'react';
import { UserPreferences } from '../types';

interface Props {
  onComplete: (prefs: UserPreferences) => void;
}

const MissionQuestions: React.FC<Props> = ({ onComplete }) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<UserPreferences>({
    timing: '',
    companion: '',
    nextSearch: ''
  });

  const questions = [
    {
      id: 'timing',
      title: 'いつ頃、泊まってみたいですか？',
      options: ['週末のリフレッシュ', '長期休暇', 'ワーケーション', 'まだ決まっていない']
    },
    {
      id: 'companion',
      title: 'どなたと過ごす予定ですか？',
      options: ['一人でゆっくり', 'パートナーと', '友人とグループで', '家族・子どもと一緒に']
    },
    {
      id: 'nextSearch',
      title: '次の旅先を探しそうな時期は？',
      options: ['1ヶ月以内', '2〜3ヶ月後', '半年後くらい', '未定']
    }
  ];

  const handleSelect = (option: string) => {
    const key = questions[currentIdx].id;
    const newAnswers = { ...answers, [key]: option };
    setAnswers(newAnswers);

    if (currentIdx < questions.length - 1) {
      setCurrentIdx(currentIdx + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const progressWidth = `${((currentIdx + 1) / questions.length) * 100}%`;

  return (
    <div className="p-8 min-h-screen flex flex-col animate-fadeIn">
      <div className="w-full bg-stone-200 h-1 rounded-full mb-12">
        <div 
          className="fav-accent h-1 rounded-full transition-all duration-500" 
          style={{ width: progressWidth }}
        ></div>
      </div>

      <div className="flex-grow">
        <span className="text-emerald-700 font-bold text-xs uppercase tracking-widest mb-2 block">Mission 0{currentIdx + 1}</span>
        <h2 className="text-2xl font-bold mb-8 leading-tight">{questions[currentIdx].title}</h2>

        <div className="space-y-4">
          {questions[currentIdx].options.map((option) => (
            <button
              key={option}
              onClick={() => handleSelect(option)}
              className="w-full text-left p-5 border border-stone-200 bg-white rounded-2xl hover:border-emerald-700 hover:bg-emerald-50 transition-colors shadow-sm active:bg-emerald-100"
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 text-center text-stone-400 text-xs">
        あなたのペースで、理想の旅を教えてください。
      </div>
    </div>
  );
};

export default MissionQuestions;
