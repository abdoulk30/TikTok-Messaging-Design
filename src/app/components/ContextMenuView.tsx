export function ContextMenuView() {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-200/60 flex items-center justify-center px-4">
      {/* Emoji Reaction Bar */}
      <div className="absolute top-32 left-1/2 transform -translate-x-1/2 bg-white rounded-full shadow-lg px-4 py-3 flex gap-3">
        <button className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full text-2xl hover:scale-110 transition-transform">
          ❤️
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-2xl hover:scale-110 transition-transform">
          😂
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-2xl hover:scale-110 transition-transform">
          😢
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-2xl hover:scale-110 transition-transform">
          👍
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-2xl hover:scale-110 transition-transform">
          😡
        </button>
        <button className="w-12 h-12 flex items-center justify-center text-2xl hover:scale-110 transition-transform">
          🤔
        </button>
      </div>

      {/* Message that was clicked */}
      <div className="absolute top-80 right-8">
        <div className="bg-[#54a9d8] text-white px-6 py-4 rounded-2xl rounded-tr-sm shadow-lg">
          Aii that's good
        </div>
      </div>

      {/* Context Menu */}
      <div className="bg-white rounded-2xl shadow-2xl w-72 overflow-hidden">
        <button className="w-full px-6 py-4 text-left hover:bg-gray-50 flex items-center gap-4 border-b border-gray-100">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
            />
          </svg>
          <span className="font-medium text-lg">Edit</span>
        </button>

        <button className="w-full px-6 py-4 text-left hover:bg-gray-50 flex items-center gap-4 border-b border-gray-100">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6"
            />
          </svg>
          <span className="font-medium text-lg">Reply</span>
        </button>

        <button className="w-full px-6 py-4 text-left hover:bg-gray-50 flex items-center gap-4 border-b border-gray-100">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
          <span className="font-medium text-lg">Forward</span>
        </button>

        <button className="w-full px-6 py-4 text-left hover:bg-gray-50 flex items-center gap-4 border-b border-gray-100">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
            />
          </svg>
          <span className="font-medium text-lg">Copy</span>
        </button>

        <button className="w-full px-6 py-4 text-left hover:bg-gray-50 flex items-center gap-4 border-b border-gray-100">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
            />
          </svg>
          <span className="font-medium text-lg">Translate</span>
        </button>

        <button className="w-full px-6 py-4 text-left hover:bg-red-50 flex items-center gap-4 border-b border-gray-100">
          <svg
            className="w-6 h-6 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          <span className="font-medium text-lg text-red-500">Delete for all</span>
        </button>

        <button className="w-full px-6 py-4 text-left hover:bg-red-50 flex items-center gap-4">
          <svg
            className="w-6 h-6 text-red-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
          <span className="font-medium text-lg text-red-500">Delete for me</span>
        </button>
      </div>
    </div>
  );
}
