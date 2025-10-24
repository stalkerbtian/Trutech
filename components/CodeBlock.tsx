
import React, { useState } from 'react';
import { CopyIcon, CheckIcon } from './IconComponents';
import { trackEvent } from '../utils/analytics';

interface CodeBlockProps {
  code: string;
  language: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code, language }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code).then(() => {
      setCopied(true);
      trackEvent('copy_code', { language });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="bg-neutral-900 rounded-lg relative group my-4">
      <div className="absolute top-2 right-2">
        <button
          onClick={handleCopy}
          className="p-2 bg-neutral-700 text-neutral-300 rounded-md text-xs font-mono transition-all duration-200 hover:bg-neutral-600 focus:outline-none focus:ring-2 focus:ring-accent"
          aria-label="Copy code"
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
        </button>
      </div>
      <pre className="p-4 text-sm text-white overflow-x-auto rounded-lg">
        <code className={`language-${language}`}>{code}</code>
      </pre>
    </div>
  );
};

export default CodeBlock;
