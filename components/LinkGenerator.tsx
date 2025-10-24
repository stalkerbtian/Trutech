
import React, { useState, useMemo } from 'react';
import { LinkIcon } from './IconComponents';
import { trackEvent } from '../utils/analytics';

interface LinkGeneratorProps {
  type: 'telegram' | 'whatsapp';
}

const LinkGenerator: React.FC<LinkGeneratorProps> = ({ type }) => {
  const [botName, setBotName] = useState('yourbot');
  const [platform, setPlatform] = useState('linkedin');
  const [phoneNumber, setPhoneNumber] = useState('1234567890');
  const [message, setMessage] = useState("Hi, I'm a real estate agent from Telegram.");
  const [copied, setCopied] = useState(false);
  
  const generatedLink = useMemo(() => {
    if (type === 'telegram') {
      return `https://t.me/${botName}?start=${platform}`;
    } else {
      const encodedMessage = encodeURIComponent(message);
      return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    }
  }, [type, botName, platform, phoneNumber, message]);

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLink).then(() => {
      setCopied(true);
      trackEvent('copy_link', { type, link: generatedLink });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    trackEvent('form_interaction', {
      formType: type,
      field: e.target.id,
      value: e.target.value,
    });
  };

  return (
    <div className="p-4 bg-neutral-100 border border-neutral-200 rounded-lg mt-4">
      <h4 className="font-semibold mb-2 text-neutral-800">
        {type === 'telegram' ? 'Generate Telegram Deep Link' : 'Generate WhatsApp Click-to-Chat Link'}
      </h4>
      
      {type === 'telegram' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
          <div>
            <label htmlFor="botName" className="block text-sm font-medium text-neutral-700">Bot Username</label>
            <input 
              type="text" 
              id="botName"
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              onBlur={handleBlur}
              className="mt-1 block w-full px-3 py-2 bg-white border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
          <div>
            <label htmlFor="platform" className="block text-sm font-medium text-neutral-700">Source Platform</label>
            <select 
              id="platform"
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              onBlur={handleBlur}
              className="mt-1 block w-full px-3 py-2 bg-white border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            >
              <option value="linkedin">LinkedIn</option>
              <option value="ig_realestate">Instagram</option>
              <option value="website">Website</option>
              <option value="facebook_group">Facebook Group</option>
            </select>
          </div>
        </div>
      )}

      {type === 'whatsapp' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
          <div>
            <label htmlFor="phoneNumber" className="block text-sm font-medium text-neutral-700">WhatsApp Number</label>
            <input 
              type="text" 
              id="phoneNumber"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              onBlur={handleBlur}
              placeholder="Include country code"
              className="mt-1 block w-full px-3 py-2 bg-white border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
           <div className="md:col-span-2">
            <label htmlFor="message" className="block text-sm font-medium text-neutral-700">Pre-filled Message</label>
            <textarea
              id="message"
              value={message}
              rows={2}
              onChange={(e) => setMessage(e.target.value)}
              onBlur={handleBlur}
              className="mt-1 block w-full px-3 py-2 bg-white border border-neutral-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            />
          </div>
        </div>
      )}

      <div className="flex items-center bg-white p-2 border border-neutral-300 rounded-md shadow-sm">
        <LinkIcon className="text-neutral-400 mr-2 flex-shrink-0" />
        <input 
          type="text" 
          readOnly 
          value={generatedLink} 
          className="text-sm text-primary w-full bg-transparent focus:outline-none"
          aria-label="Generated link"
        />
        <button
          onClick={handleCopy}
          className="ml-2 px-3 py-1 text-sm font-semibold text-white bg-primary rounded-md hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary transition-colors"
        >
          {copied ? 'Copied!' : 'Copy'}
        </button>
      </div>
    </div>
  );
};

export default LinkGenerator;
