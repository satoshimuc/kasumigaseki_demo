
import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const Root: React.FC = () => {
  const [liffInitialized, setLiffInitialized] = useState(false);

  useEffect(() => {
    // @ts-ignore
    if (typeof liff !== 'undefined') {
      // @ts-ignore
      liff.init({ liffId: "LIFF_ID_PLACEHOLDER" })
        .then(() => {
          console.log("LIFF initialized");
          setLiffInitialized(true);
        })
        .catch((err: any) => {
          console.error("LIFF initialization failed", err);
          // For local development, we still want to see the app
          setLiffInitialized(true);
        });
    } else {
      // Not in LINE environment, just proceed
      setLiffInitialized(true);
    }
  }, []);

  if (!liffInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-stone-50">
        <div className="text-center animate-pulse">
          <div className="w-16 h-16 border-4 border-emerald-800 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-stone-500 font-light">Loading fav journey...</p>
        </div>
      </div>
    );
  }

  return (
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
};

const root = ReactDOM.createRoot(rootElement);
root.render(<Root />);
