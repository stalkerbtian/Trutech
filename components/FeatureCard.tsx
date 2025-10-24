
import React from 'react';

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, children }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-neutral-200 p-6 flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 h-full">
      <div className="flex items-center mb-4">
        <div className="p-3 bg-blue-100 rounded-full mr-4">
          {icon}
        </div>
        <h3 className="text-xl font-bold text-neutral-900">{title}</h3>
      </div>
      <div className="text-neutral-700 text-base">
        {children}
      </div>
    </div>
  );
};

export default FeatureCard;
