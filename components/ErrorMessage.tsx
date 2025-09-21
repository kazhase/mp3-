import React from 'react';
import { ErrorIcon } from './Icons';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="flex items-center gap-4 p-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400 border border-red-200 dark:border-red-600" role="alert">
      <ErrorIcon />
      <span className="font-medium">{message}</span>
    </div>
  );
};

export default ErrorMessage;
