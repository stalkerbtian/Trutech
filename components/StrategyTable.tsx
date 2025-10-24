
import React from 'react';
import { LinkedInIcon, InstagramIcon, WebsiteIcon, FacebookIcon } from './IconComponents';

const strategies = [
  {
    platform: "LinkedIn",
    icon: <LinkedInIcon />,
    strategy: "Post short videos: “How I booked 5 showings using WhatsApp automation” → Link in bio to Telegram bot",
  },
  {
    platform: "Instagram",
    icon: <InstagramIcon />,
    strategy: "Story CTA: “DM ‘AUTO’ → Get our free lead qualifier” → Auto-reply with bot link",
  },
  {
    platform: "Website",
    icon: <WebsiteIcon />,
    strategy: "Pop-up: “Get our free WhatsApp lead script” → Redirect to Telegram",
  },
  {
    platform: "Facebook Groups",
    icon: <FacebookIcon />,
    strategy: "Share value, then: “I built a free tool—DM me ‘BOT’ for access”",
  },
];

const StrategyTable: React.FC = () => {
  return (
    <div className="overflow-x-auto">
      <div className="min-w-full bg-white rounded-lg shadow-md border border-neutral-200">
        <table className="min-w-full divide-y divide-neutral-200">
          <thead className="bg-neutral-100">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-neutral-700 uppercase tracking-wider">
                Platform
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-bold text-neutral-700 uppercase tracking-wider">
                Strategy
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-neutral-200">
            {strategies.map((item, index) => (
              <tr key={index} className="hover:bg-neutral-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-6 w-6">
                      {item.icon}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-neutral-900">{item.platform}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-neutral-800">{item.strategy}</div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StrategyTable;
