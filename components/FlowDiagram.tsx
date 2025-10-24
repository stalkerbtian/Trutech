
import React from 'react';
import { ArrowIcon, LinkedInIcon, InstagramIcon, WebsiteIcon, TelegramIcon, QualifyIcon, WhatsAppIcon, NurtureIcon, CrmIcon } from './IconComponents';

interface FlowStepProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FlowStep: React.FC<FlowStepProps> = ({ icon, title, description }) => (
  <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md border border-neutral-200 h-full">
    <div className="p-3 bg-blue-100 rounded-full mb-3">{icon}</div>
    <h3 className="font-bold text-neutral-800">{title}</h3>
    <p className="text-sm text-neutral-700">{description}</p>
  </div>
);

const FlowDiagram: React.FC = () => {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-xl border border-neutral-200">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-2">
        
        {/* Step 1: Platforms */}
        <div className="flex flex-col items-center">
          <div className="flex gap-4">
            <div className="flex flex-col items-center p-4 bg-neutral-100 rounded-xl shadow-sm border border-neutral-200">
              <div className="flex gap-4">
                <LinkedInIcon />
                <InstagramIcon />
                <WebsiteIcon />
              </div>
              <h3 className="font-bold text-neutral-800 mt-2">External Platforms</h3>
              <p className="text-sm text-neutral-700">User clicks CTA</p>
            </div>
          </div>
        </div>

        <ArrowIcon className="transform lg:rotate-0 rotate-90" />

        {/* Step 2: Telegram Bot */}
        <FlowStep icon={<TelegramIcon />} title="Telegram Bot" description="Engages user with tailored welcome" />

        <ArrowIcon className="transform lg:rotate-0 rotate-90" />
        
        {/* Step 3: Qualification */}
        <div className="relative flex flex-col items-center">
            <FlowStep icon={<QualifyIcon />} title="Qualify Lead?" description="Asks smart questions" />
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 lg:top-1/2 lg:left-full lg:translate-x-0 lg:mt-0 lg:ml-2 flex lg:flex-col gap-2 items-center">
                <div className="w-px h-6 lg:w-6 lg:h-px bg-neutral-300"></div>
                <div className="flex flex-col lg:flex-row gap-2">
                    <div className="absolute top-10 left-full ml-10 hidden lg:block">
                        <ArrowIcon />
                    </div>
                    <div className="absolute -top-10 left-full ml-10 hidden lg:block">
                         <ArrowIcon className="transform -scale-y-100" />
                    </div>
                </div>
            </div>

            <div className="absolute top-20 right-full mr-12 hidden lg:block text-right">
                <p className="font-bold text-green-600">Yes</p>
            </div>
             <div className="absolute -top-10 right-full mr-12 hidden lg:block text-right">
                <p className="font-bold text-red-600">No</p>
            </div>
        </div>

        {/* Step 4: Branching Paths */}
        <div className="flex flex-col gap-8 mt-16 lg:mt-0 lg:ml-24">
            <div className="flex items-center gap-2">
                <p className="font-bold text-green-600 lg:hidden">Yes</p>
                <ArrowIcon className="transform lg:hidden rotate-90" />
                <FlowStep icon={<WhatsAppIcon />} title="Send to WhatsApp" description="With pre-filled context" />
                <ArrowIcon className="hidden lg:block"/>
                <FlowStep icon={<CrmIcon />} title="CRM / Follow-up" description="Convert lead" />
            </div>
            <div className="flex items-center gap-2">
                <p className="font-bold text-red-600 lg:hidden">No</p>
                <ArrowIcon className="transform lg:hidden rotate-90" />
                <FlowStep icon={<NurtureIcon />} title="Nurture Sequence" description="Add to tips channel" />
            </div>
        </div>

      </div>
    </div>
  );
};

export default FlowDiagram;

