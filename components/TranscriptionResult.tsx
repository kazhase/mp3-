import React, { useState, useCallback } from 'react';
import { CopyIcon, CheckIcon } from './Icons';

interface TranscriptionResultProps {
  text: string;
}

const TranscriptionResult: React.FC<TranscriptionResultProps> = ({ text }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [text]);

  return (
    <div className="w-full space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">書き起こし結果</h2>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-md dark:text-gray-300 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 dark:focus:ring-offset-gray-800 transition-colors"
        >
          {copied ? (
            <>
              <CheckIcon />
              コピー完了
            </>
          ) : (
            <>
              <CopyIcon />
              コピー
            </>
          )}
        </button>
      </div>
      <div className="w-full p-4 bg-gray-50 dark:bg-gray-700/50 border border-gray-200 dark:border-gray-600 rounded-lg max-h-96 overflow-y-auto">
        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap font-mono text-sm leading-relaxed">
          {text}
        </p>
      </div>
    </div>
  );
};

export default TranscriptionResult;
