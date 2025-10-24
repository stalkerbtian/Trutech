
import React from 'react';
import { BotIcon } from './IconComponents';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-primary to-secondary text-white shadow-lg">
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="flex justify-center items-center gap-4 mb-2">
            <BotIcon />
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Real Estate Lead Funnel Builder</h1>
        </div>
        <p className="text-lg md:text-xl text-indigo-100 max-w-3xl mx-auto">
          Turn your social media traffic into qualified, high-intent real estate leads with an automated Telegram-to-WhatsApp pipeline.
        </p>
      </div>
    </header>
  );
};

export default Header;
