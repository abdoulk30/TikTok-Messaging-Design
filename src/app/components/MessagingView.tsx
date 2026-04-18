import { useState } from 'react';
import { ChevronLeft, Flag, MoreVertical, Image, Smile, Mic } from 'lucide-react';

const BLANK_AVATAR = 'https://images.unsplash.com/photo-1590958751288-c5cf1cc5f5fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFuayUyMGF2YXRhciUyMHNpbGhvdWV0dGV8ZW58MXx8fHwxNzcwMjU4NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'other';
  timestamp?: string;
  edited?: boolean;
}

export function MessagingView() {
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: 'how are you', sender: 'other' },
    { id: '2', text: "how's school", sender: 'other' },
    { id: '3', text: "how's life", sender: 'other' },
    { id: '4', text: "It's good", sender: 'user' },
    { id: '5', text: 'How are you', sender: 'user' },
  ]);
  const [inputText, setInputText] = useState('');
  const [contextMenu, setContextMenu] = useState<{
    visible: boolean;
    x: number;
    y: number;
    messageId: string;
  } | null>(null);
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleContextMenu = (e: React.MouseEvent, messageId: string) => {
    e.preventDefault();
    const message = messages.find(m => m.id === messageId);
    if (message) {
      setContextMenu({
        visible: true,
        x: e.clientX,
        y: e.clientY,
        messageId,
      });
    }
  };

  const handleCloseContextMenu = () => {
    setContextMenu(null);
  };

  const handleEdit = () => {
    if (contextMenu) {
      const message = messages.find(m => m.id === contextMenu.messageId);
      if (message) {
        setEditingMessageId(message.id);
        setEditText(message.text);
        setContextMenu(null);
      }
    }
  };

  const handleSaveEdit = () => {
    if (editingMessageId) {
      setMessages(messages.map(m =>
        m.id === editingMessageId ? { ...m, text: editText, edited: true } : m
      ));
      setEditingMessageId(null);
      setEditText('');
    }
  };

  const handleCancelEdit = () => {
    setEditingMessageId(null);
    setEditText('');
  };

  const handleDelete = (deleteType: 'me' | 'all') => {
    if (contextMenu) {
      setMessages(messages.filter(m => m.id !== contextMenu.messageId));
      setContextMenu(null);
    }
  };

  const handleSendMessage = () => {
    if (inputText.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputText,
        sender: 'user',
      };
      setMessages([...messages, newMessage]);
      setInputText('');
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 flex flex-col" onClick={handleCloseContextMenu}>
      {/* Header */}
      <header className="bg-white px-4 py-3 flex items-center gap-3 border-b">
        <button className="p-1">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <img
          src={BLANK_AVATAR}
          alt="Profile"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex-1">
          <div className="font-medium">tiktok_user</div>
        </div>
        <div className="flex items-center gap-1 text-pink-500">
          <span className="text-xl">🔥</span>
          <span className="font-semibold">113</span>
        </div>
        <button className="p-1">
          <Flag className="w-6 h-6" />
        </button>
        <button className="p-1">
          <MoreVertical className="w-6 h-6" />
        </button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            onContextMenu={(e) => handleContextMenu(e, message.id)}
          >
            {message.sender === 'other' && (
              <img
                src={BLANK_AVATAR}
                alt="Avatar"
                className="w-8 h-8 rounded-full mr-2 object-cover"
              />
            )}
            {editingMessageId === message.id ? (
              <div className="flex flex-col gap-2 max-w-[70%]">
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  className="px-4 py-3 rounded-2xl border-2 border-blue-400 focus:outline-none"
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    onClick={handleSaveEdit}
                    className="px-3 py-1 bg-blue-500 text-white text-sm rounded-lg"
                  >
                    Save
                  </button>
                  <button
                    onClick={handleCancelEdit}
                    className="px-3 py-1 bg-gray-300 text-gray-700 text-sm rounded-lg"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-end max-w-[70%]">
                <div
                  className={`px-5 py-3 rounded-2xl cursor-pointer select-none ${
                    message.sender === 'user'
                      ? 'bg-[#54a9d8] text-white'
                      : 'bg-white'
                  }`}
                >
                  {message.text}
                </div>
                {message.edited && (
                  <span className="text-xs text-gray-400 mt-1">edited</span>
                )}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="bg-white border-t px-4 py-3">
        <div className="flex items-center gap-3">
          <button className="p-2 bg-[#54a9d8] rounded-full">
            <div className="w-5 h-5 border-2 border-white rounded-full" />
          </button>
          <input
            type="text"
            placeholder="Message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            className="flex-1 bg-transparent text-gray-500 focus:outline-none"
          />
          <button className="p-2">
            <Image className="w-6 h-6" />
          </button>
          <button className="p-2">
            <Smile className="w-6 h-6" />
          </button>
          <button className="p-2">
            <Mic className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Context Menu */}
      {contextMenu?.visible && (
        <div
          className="fixed bg-white rounded-2xl shadow-2xl py-2 w-64 z-50"
          style={{
            left: `${contextMenu.x}px`,
            top: `${contextMenu.y}px`,
            transform: 'translate(-50%, -50%)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={handleEdit}
            className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3"
          >
            <span className="text-xl">✏️</span>
            <span className="font-medium">Edit</span>
          </button>
          <button className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
            <span className="text-xl">↩️</span>
            <span className="font-medium">Reply</span>
          </button>
          <button className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
            <span className="text-xl">↗️</span>
            <span className="font-medium">Forward</span>
          </button>
          <button className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
            <span className="text-xl">📋</span>
            <span className="font-medium">Copy</span>
          </button>
          <button className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3">
            <span className="text-xl">🌐</span>
            <span className="font-medium">Translate</span>
          </button>
          <button
            onClick={() => handleDelete('all')}
            className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3 text-red-500"
          >
            <span className="text-xl">🗑️</span>
            <span className="font-medium">Delete for all</span>
          </button>
          <button
            onClick={() => handleDelete('me')}
            className="w-full px-6 py-3 text-left hover:bg-gray-50 flex items-center gap-3 text-red-500"
          >
            <span className="text-xl">🗑️</span>
            <span className="font-medium">Delete for me</span>
          </button>
        </div>
      )}
    </div>
  );
}