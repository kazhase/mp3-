import React, { useState, useCallback } from 'react';
import { transcribeAudio } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import { TranscriptionStatus } from './types';
import FileUpload from './components/FileUpload';
import TranscriptionResult from './components/TranscriptionResult';
import Loader from './components/Loader';
import { HeaderIcon, ErrorIcon } from './components/Icons';
import ErrorMessage from './components/ErrorMessage';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [status, setStatus] = useState<TranscriptionStatus>(TranscriptionStatus.IDLE);
  const [transcription, setTranscription] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (file.type !== 'audio/mpeg') {
      setError('MP3ファイルのみアップロードできます。');
      setSelectedFile(null);
      setStatus(TranscriptionStatus.ERROR);
      return;
    }
    setSelectedFile(file);
    setError(null);
    setStatus(TranscriptionStatus.IDLE);
    setTranscription('');
  }, []);

  const handleTranscribe = async () => {
    if (!selectedFile) {
      setError('ファイルが選択されていません。');
      setStatus(TranscriptionStatus.ERROR);
      return;
    }

    setStatus(TranscriptionStatus.PROCESSING);
    setError(null);
    setTranscription('');

    try {
      const audioBase64 = await fileToBase64(selectedFile);
      const result = await transcribeAudio(audioBase64, selectedFile.type);
      setTranscription(result);
      setStatus(TranscriptionStatus.SUCCESS);
    } catch (err) {
      console.error(err);
      setError('書き起こし中にエラーが発生しました。しばらくしてからもう一度お試しください。');
      setStatus(TranscriptionStatus.ERROR);
    }
  };

  const resetState = () => {
    setSelectedFile(null);
    setStatus(TranscriptionStatus.IDLE);
    setTranscription('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8 transition-colors duration-300">
      <div className="w-full max-w-3xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-4">
            <HeaderIcon />
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">MP3 書き起こしツール</h1>
          </div>
          <p className="text-md text-gray-600 dark:text-gray-400">
            Gemini AI を利用して、MP3オーディオファイルを簡単にテキストへ変換します。
          </p>
        </header>

        <main className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 sm:p-8 space-y-6">
          {status !== TranscriptionStatus.IDLE && status !== TranscriptionStatus.ERROR && (
            <div className="text-center">
              <p className="font-semibold text-indigo-600 dark:text-indigo-400">選択中のファイル:</p>
              <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{selectedFile?.name}</p>
            </div>
          )}

          {status === TranscriptionStatus.IDLE || status === TranscriptionStatus.ERROR ? (
            <FileUpload onFileSelect={handleFileSelect} disabled={status === TranscriptionStatus.PROCESSING} />
          ) : null}
          
          {selectedFile && (status === TranscriptionStatus.IDLE || status === TranscriptionStatus.ERROR) && (
              <div className="text-center mt-4">
                 <p className="font-semibold text-indigo-600 dark:text-indigo-400">選択中のファイル:</p>
                 <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{selectedFile?.name}</p>
              </div>
          )}

          {status === TranscriptionStatus.PROCESSING && <Loader />}
          {error && status === TranscriptionStatus.ERROR && <ErrorMessage message={error} />}
          {status === TranscriptionStatus.SUCCESS && <TranscriptionResult text={transcription} />}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            {selectedFile && (status === TranscriptionStatus.IDLE || status === TranscriptionStatus.ERROR) && (
              <button
                onClick={handleTranscribe}
                disabled={!selectedFile || status === TranscriptionStatus.PROCESSING}
                className="w-full sm:w-auto bg-indigo-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300 dark:focus:ring-indigo-800 transition-all duration-300 ease-in-out disabled:bg-gray-400 dark:disabled:bg-gray-600 disabled:cursor-not-allowed transform hover:scale-105"
              >
                書き起こし開始
              </button>
            )}

            {(status === TranscriptionStatus.SUCCESS || status === TranscriptionStatus.ERROR) && (
              <button
                onClick={resetState}
                className="w-full sm:w-auto bg-gray-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-700 transition-all duration-300 ease-in-out transform hover:scale-105"
              >
                別のファイルを試す
              </button>
            )}
          </div>
        </main>

        <footer className="text-center mt-8 text-sm text-gray-500 dark:text-gray-400">
          <p>Powered by Google Gemini</p>
        </footer>
      </div>
    </div>
  );
};

export default App;
