import React, { useState, useEffect, useRef } from 'react';
import { TelegramIcon, SparklesIcon, LockIcon, WhatsAppIcon } from './IconComponents';

interface BotSimulatorProps {
  apiKey: string | null;
}

interface Message {
  id: number;
  sender: 'bot' | 'user';
  type: 'text' | 'buttons' | 'link';
  content: any;
  platform?: 'linkedin' | 'ig_realestate';
}

const botMessages = {
  welcome: {
    linkedin: "Hi there 👋 Saw you came from LinkedIn! Are you a real estate agent looking to automate lead follow-ups via WhatsApp?",
    ig_realestate: "Welcome! 👋 You found us on Instagram. Want to turn DMs into booked showings—automatically?",
  },
  qualification: "Great! Just a couple of quick questions to see how we can help. Are you a licensed real estate agent?",
  leadsQuestion: "Got it. Roughly how many leads do you generate per week?",
  whatsappQuestion: "Perfect. And do you currently use WhatsApp to communicate with clients?",
  redirect: {
    text: "✅ Awesome! You're a perfect fit. We can help you automate this process. Tap below to see the final handoff to your WhatsApp.",
    link: "https://wa.me/1234567890?text=Hi%2C%20I'm%20a%20real%20estate%20agent%20from%20Telegram%20interested%20in%20automation."
  },
  nurture_prompt: "No problem! We share free tips on lead generation. Would you like a quick tip right now?",
  nurture_tip: "Here's one: Reply to new leads within 5 minutes to increase your contact rate by 900%! We share more tips like this in our free Telegram channel.",
  nurture_decline: "Alright! If you change your mind, you know where to find us. Good luck with your business!",
};

const BotSimulator: React.FC<BotSimulatorProps> = ({ apiKey }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSimulating, setIsSimulating] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const addMessage = (message: Omit<Message, 'id'>) => {
    setMessages(prev => [...prev, { ...message, id: Date.now() + Math.random() }]);
  };

  const startSimulation = (platform: 'linkedin' | 'ig_realestate') => {
    setIsSimulating(true);
    setMessages([]);

    setTimeout(() => {
      addMessage({
        sender: 'bot',
        type: 'text',
        content: botMessages.welcome[platform],
        platform,
      });
      setTimeout(() => {
        addMessage({
          sender: 'bot',
          type: 'buttons',
          content: [
            { text: "Yes, I'm an agent", callback: () => handleResponse('agent_yes') },
            { text: "Just exploring", callback: () => handleResponse('agent_no') },
          ]
        });
      }, 1000);
    }, 500);
  };
  
  const startNurtureSequence = () => {
    setTimeout(() => {
      addMessage({ sender: 'bot', type: 'text', content: botMessages.nurture_prompt });
      setTimeout(() => addMessage({
        sender: 'bot', type: 'buttons', content: [
          { text: "Sure, give me a tip!", callback: () => handleResponse('nurture_tip_yes') },
          { text: "No, thanks", callback: () => handleResponse('nurture_tip_no') },
        ]
      }), 1000);
    }, 1200);
  };

  const handleResponse = (responseType: string) => {
    // Remove buttons after click
    setMessages(prev => prev.filter(m => m.type !== 'buttons'));

    switch (responseType) {
      case 'agent_yes':
        addMessage({ sender: 'user', type: 'text', content: "Yes, I'm an agent" });
        setTimeout(() => {
          addMessage({ sender: 'bot', type: 'text', content: botMessages.qualification });
          setTimeout(() => addMessage({
            sender: 'bot', type: 'buttons', content: [
              { text: "Yes, licensed", callback: () => handleResponse('licensed_yes') },
              { text: "Not yet", callback: () => handleResponse('licensed_no') },
            ]
          }), 1000);
        }, 1200);
        break;
      case 'agent_no':
        addMessage({ sender: 'user', type: 'text', content: "Just exploring" });
        startNurtureSequence();
        break;
      case 'licensed_yes':
        addMessage({ sender: 'user', type: 'text', content: "Yes, licensed" });
        setTimeout(() => {
          addMessage({ sender: 'bot', type: 'text', content: botMessages.leadsQuestion });
          setTimeout(() => addMessage({
            sender: 'bot', type: 'buttons', content: [
              { text: "1-10", callback: () => handleResponse('leads_low') },
              { text: "10-20", callback: () => handleResponse('leads_mid') },
              { text: "20+", callback: () => handleResponse('leads_high') },
            ]
          }), 1000);
        }, 1200);
        break;
      case 'licensed_no':
        addMessage({ sender: 'user', type: 'text', content: "Not yet" });
        startNurtureSequence();
        break;
      case 'leads_high': // Assume high-value lead path
        addMessage({ sender: 'user', type: 'text', content: "20+" });
        setTimeout(() => {
          addMessage({ sender: 'bot', type: 'text', content: botMessages.whatsappQuestion });
          setTimeout(() => addMessage({
            sender: 'bot', type: 'buttons', content: [
              { text: "Yes, daily", callback: () => handleResponse('whatsapp_yes') },
              { text: "Sometimes", callback: () => handleResponse('whatsapp_yes') },
            ]
          }), 1000);
        }, 1200);
        break;
      case 'leads_low':
      case 'leads_mid':
         addMessage({ sender: 'user', type: 'text', content: "1-20" });
         startNurtureSequence();
        break;
      case 'whatsapp_yes':
        addMessage({ sender: 'user', type: 'text', content: "Yes, daily" });
        setTimeout(() => {
          addMessage({ sender: 'bot', type: 'text', content: botMessages.redirect.text });
          setTimeout(() => {
            addMessage({ sender: 'bot', type: 'link', content: { text: '👉 Start WhatsApp Flow', url: botMessages.redirect.link, linkType: 'whatsapp' } });
            setTimeout(() => setIsSimulating(false), 2000);
          }, 1000);
        }, 1200);
        break;
      case 'nurture_tip_yes':
        addMessage({ sender: 'user', type: 'text', content: "Sure, give me a tip!" });
        setTimeout(() => {
          addMessage({ sender: 'bot', type: 'text', content: botMessages.nurture_tip });
          setTimeout(() => {
            addMessage({
              sender: 'bot',
              type: 'link',
              content: { text: '🚀 Join Agent Automation Hub', url: 'https://t.me/telegram', linkType: 'telegram' }
            });
            setTimeout(() => setIsSimulating(false), 2000);
          }, 1000);
        }, 1200);
        break;
      case 'nurture_tip_no':
        addMessage({ sender: 'user', type: 'text', content: "No, thanks" });
        setTimeout(() => {
          addMessage({ sender: 'bot', type: 'text', content: botMessages.nurture_decline });
          setTimeout(() => setIsSimulating(false), 2000);
        }, 1200);
        break;
    }
  };

  if (!apiKey) {
    return (
      <div className="relative p-4 bg-neutral-100 border border-neutral-200 rounded-lg mt-4 h-96 flex items-center justify-center">
        <div className="absolute inset-0 bg-white/50 backdrop-blur-sm rounded-lg z-10"></div>
        <div className="text-center z-20">
          <LockIcon />
          <h4 className="font-semibold mt-2 text-neutral-800">Unlock Interactive Demo</h4>
          <p className="text-neutral-600 text-sm">Enter your Bot API Key in the configuration section above.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 bg-neutral-100 border border-neutral-200 rounded-lg mt-4">
      <h4 className="font-semibold mb-2 text-neutral-800 flex items-center"><SparklesIcon /> <span className="ml-2">Live Bot Simulator</span></h4>
      <div className="bg-blue-50/50 h-96 rounded-lg flex flex-col p-2 border border-neutral-200 shadow-inner">
        {isSimulating ? (
          <div className="flex-grow overflow-y-auto p-2 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.sender === 'bot' && <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white flex-shrink-0"><TelegramIcon className="w-5 h-5 text-white" /></div>}
                <div className={`max-w-[80%] p-3 rounded-xl ${msg.sender === 'bot' ? 'bg-white rounded-bl-none shadow-sm' : 'bg-primary text-white rounded-br-none shadow-sm'}`}>
                  {msg.type === 'text' && <p className="text-sm">{msg.content}</p>}
                  {msg.type === 'link' && (
                    <a 
                      href={msg.content.url} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className={`text-sm font-semibold flex items-center gap-2 p-3 rounded-lg border transition-colors ${
                        msg.content.linkType === 'telegram'
                          ? 'text-blue-600 bg-white border-blue-200 hover:bg-blue-50'
                          : 'text-green-600 bg-white border-green-200 hover:bg-green-50'
                      }`}
                    >
                       {msg.content.linkType === 'telegram' 
                          ? <TelegramIcon className="w-5 h-5 text-blue-500" />
                          : <WhatsAppIcon className="w-5 h-5 text-green-500" />
                       }
                      {msg.content.text}
                    </a>
                  )}
                </div>
              </div>
            ))}
             {messages.find(m => m.type === 'buttons') && (
              <div className="flex justify-end pt-2">
                <div className="flex flex-col items-end gap-2">
                  {messages.find(m => m.type === 'buttons')?.content.map((btn: any) => (
                    <button key={btn.text} onClick={btn.callback} className="bg-white text-primary text-sm font-semibold py-2 px-4 rounded-full border border-primary hover:bg-blue-50 transition-colors shadow-sm">
                      {btn.text}
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        ) : (
          <div className="flex-grow flex flex-col items-center justify-center text-center p-4">
            <p className="font-semibold text-neutral-800 mb-4">Choose a source to start the simulation:</p>
            <div className="flex gap-4">
              <button onClick={() => startSimulation('linkedin')} className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">From LinkedIn</button>
              <button onClick={() => startSimulation('ig_realestate')} className="px-4 py-2 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transition-colors">From Instagram</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BotSimulator;
