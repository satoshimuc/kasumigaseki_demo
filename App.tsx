
import React, { useState, useCallback } from 'react';
import { AppStep, UserPreferences } from './types';
import Welcome from './components/Welcome';
import MissionQuestions from './components/MissionQuestions';
import MissionResult from './components/MissionResult';
import HotelDiagnosis from './components/HotelDiagnosis';
import Dashboard from './components/Dashboard';
import PostStay from './components/PostStay';

const App: React.FC = () => {
  const [step, setStep] = useState<AppStep>(AppStep.WELCOME);
  const [preferences, setPreferences] = useState<UserPreferences>({
    timing: '',
    companion: '',
    nextSearch: ''
  });
  const [userStatus, setUserStatus] = useState({
    points: 100,
    tags: [] as string[],
    hasCheckedIn: false,
    hasTakenGacha: false
  });

  const handleStartMission = () => setStep(AppStep.MISSION_QUESTIONS);

  const handleMissionComplete = (prefs: UserPreferences) => {
    setPreferences(prefs);
    // Simulate tag addition based on answers
    const newTags = [prefs.companion, prefs.timing];
    setUserStatus(prev => ({ ...prev, tags: [...prev.tags, ...newTags] }));
    setStep(AppStep.MISSION_RESULT);
  };

  const handleGoToDiagnosis = () => setStep(AppStep.HOTEL_DIAGNOSIS);
  
  const handleDiagnosisComplete = (hotel: string) => {
    setUserStatus(prev => ({ ...prev, tags: [...prev.tags, `Interested in ${hotel}`] }));
    setStep(AppStep.DASHBOARD);
  };

  const handleSimulationCheckIn = () => {
    setUserStatus(prev => ({ ...prev, hasCheckedIn: true }));
    setStep(AppStep.POST_STAY_ACTION);
  };

  const renderStep = () => {
    switch (step) {
      case AppStep.WELCOME:
        return <Welcome onStart={handleStartMission} />;
      case AppStep.MISSION_QUESTIONS:
        return <MissionQuestions onComplete={handleMissionComplete} />;
      case AppStep.MISSION_RESULT:
        return <MissionResult preferences={preferences} onNext={handleGoToDiagnosis} />;
      case AppStep.HOTEL_DIAGNOSIS:
        return <HotelDiagnosis onComplete={handleDiagnosisComplete} />;
      case AppStep.DASHBOARD:
        return <Dashboard status={userStatus} onCheckIn={handleSimulationCheckIn} />;
      case AppStep.POST_STAY_ACTION:
        return <PostStay onReturn={() => setStep(AppStep.DASHBOARD)} />;
      default:
        return <Welcome onStart={handleStartMission} />;
    }
  };

  return (
    <div className="min-h-screen max-w-md mx-auto bg-stone-50 shadow-lg relative flex flex-col">
      <header className="py-4 px-6 bg-white border-b border-stone-200 flex justify-between items-center sticky top-0 z-50">
        <div className="text-xl font-bold tracking-widest fav-text-accent">fav</div>
        <div className="text-xs text-stone-400 bg-stone-100 px-2 py-1 rounded">MEMBER STATUS</div>
      </header>

      <main className="flex-grow pb-24">
        {renderStep()}
      </main>

      {/* Persistent Navigation for Dashboard State */}
      {step === AppStep.DASHBOARD && (
        <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-stone-200 py-3 px-8 flex justify-between z-50">
          <button onClick={() => setStep(AppStep.DASHBOARD)} className="flex flex-col items-center">
             <div className="w-6 h-6 bg-emerald-800 rounded-full mb-1"></div>
             <span className="text-[10px] text-emerald-900 font-bold">HOME</span>
          </button>
          <button onClick={() => setStep(AppStep.HOTEL_DIAGNOSIS)} className="flex flex-col items-center">
             <div className="w-6 h-6 border border-stone-300 rounded-full mb-1"></div>
             <span className="text-[10px] text-stone-500">DIAGNOSIS</span>
          </button>
          <button className="flex flex-col items-center opacity-40">
             <div className="w-6 h-6 border border-stone-300 rounded-full mb-1"></div>
             <span className="text-[10px] text-stone-500">RESERVE</span>
          </button>
        </nav>
      )}
    </div>
  );
};

export default App;
