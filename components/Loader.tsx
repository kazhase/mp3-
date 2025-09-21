import React from 'react';

const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="text-lg font-medium text-gray-700 dark:text-gray-300">書き起こし中...</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">完了まで数秒かかる場合があります。</p>
    </div>
  );
};

export default Loader;
