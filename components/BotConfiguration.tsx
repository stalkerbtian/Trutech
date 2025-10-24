import React, { useState, useEffect } from 'react';
import { ConfigIcon, EyeIcon, EyeOffIcon, CheckIcon } from './IconComponents';
import { trackEvent } from '../utils/analytics';

interface BotConfigurationProps {
  apiKey: string | null;
  setApiKey: (key: string | null) => void;
}

const BotConfiguration: React.FC<BotConfigurationProps> = ({ apiKey, setApiKey }) => {
  const [localApiKey, setLocalApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    setLocalApiKey(apiKey || '');
    if (apiKey) {
      setIsSaved(true);
    }
  }, [apiKey]);

  const handleSave = () => {
    const trimmedKey = localApiKey.trim();
    if (trimmedKey) {
      setApiKey(trimmedKey);
      setIsSaved(true);
      trackEvent('save_api_key');
      setTimeout(() => setIsSaved(false), 3000); // Reset visual feedback
    }
  };

  const handleClear = () => {
    setApiKey(null);
    setLocalApiKey('');
    setIsSaved(false);
    trackEvent('clear_api_key');
  }

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow-lg border border-neutral-200">
      <div className="flex items-center mb-4">
        <ConfigIcon />
        <h3 className="text-xl font-bold text-neutral-900 ml-3">Bot API Configuration</h3>
      </div>
      <p className="text-neutral-700 text-sm mb-4">
        Your API token is stored securely in your browser's local storage and is never sent to our servers.
        Don't have a token? Get one from <a href="https://t.me/BotFather" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">BotFather</a> on Telegram.
      </p>
      <div className="flex items-center space-x-2">
        <div className="relative flex-grow">
          <input
            type={showKey ? 'text' : 'password'}
            value={localApiKey}
            onChange={(e) => {
              setLocalApiKey(e.target.value);
              setIsSaved(false);
            }}
            placeholder="Enter your Telegram Bot API Token..."
            className="w-full px-4 py-2 bg-neutral-100 border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
            aria-label="Telegram Bot API Token"
          />
          <button
            onClick={() => setShowKey(!showKey)}
            className="absolute inset-y-0 right-0 px-3 flex items-center text-neutral-500 hover:text-neutral-700"
            aria-label={showKey ? 'Hide API Key' : 'Show API Key'}
          >
            {showKey ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        </div>
        <button
          onClick={handleSave}
          className={`px-4 py-2 font-semibold text-white bg-primary rounded-md hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors flex items-center ${isSaved && 'bg-green-600 hover:bg-green-700'}`}
        >
          {isSaved && !localApiKey.includes(apiKey || 'unlikely-string') ? null : <CheckIcon />}
          <span className={isSaved ? 'ml-2' : ''}>{isSaved && apiKey === localApiKey ? 'Saved' : 'Save'}</span>
        </button>
        {apiKey && (
           <button
             onClick={handleClear}
             className="px-4 py-2 font-semibold text-neutral-700 bg-neutral-200 rounded-md hover:bg-neutral-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-neutral-400 transition-colors"
           >
             Clear
           </button>
        )}
      </div>
    </div>
  );
};

export default BotConfiguration;
