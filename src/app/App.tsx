import { useState } from 'react';
import { MessagingView } from './components/MessagingView';
import { ContextMenuView } from './components/ContextMenuView';

export default function App() {
  const [view, setView] = useState<'messaging' | 'context-menu'>('messaging');

  return (
    <div className="min-h-screen bg-white">
      {/* View Toggle Buttons */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <button
          onClick={() => setView('messaging')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            view === 'messaging'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Messaging View
        </button>
        <button
          onClick={() => setView('context-menu')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
            view === 'context-menu'
              ? 'bg-blue-500 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Context Menu View
        </button>
      </div>

      {/* Views */}
      {view === 'messaging' ? <MessagingView /> : <ContextMenuView />}
    </div>
  );
}
