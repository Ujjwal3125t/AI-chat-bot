import { memo } from 'react';

const Sidebar = memo(
  ({ conversations, activeId, onSelect, onNewChat, onDelete, isOpen, onToggle }) => {
    return (
      <>
        {/* Mobile overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-20 md:hidden"
            onClick={onToggle}
          />
        )}

        <aside
          className={`
            ${isOpen ? 'w-72 translate-x-0' : 'w-0 -translate-x-full md:translate-x-0'}
            fixed md:relative z-30 md:z-auto
            h-full bg-gray-900/95 backdrop-blur-xl border-r border-gray-800/60
            flex flex-col transition-all duration-300 ease-in-out overflow-hidden
          `}
        >
          {/* Header */}
          <div className="p-3 border-b border-gray-800/60">
            <button
              id="new-chat-btn"
              onClick={onNewChat}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl
                         border border-gray-700/50 hover:border-gray-600
                         hover:bg-gray-800/60 transition-all duration-200
                         text-sm font-medium group"
            >
              <svg
                className="w-4 h-4 text-gray-400 group-hover:text-violet-400 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              <span className="text-gray-300 group-hover:text-white transition-colors">
                New Chat
              </span>
            </button>
          </div>

          {/* Conversations */}
          <nav className="flex-1 overflow-y-auto p-2 space-y-0.5">
            {conversations.map((conv) => (
              <div
                key={conv.id}
                id={`chat-${conv.id}`}
                onClick={() => onSelect(conv.id)}
                className={`
                  group flex items-center gap-2.5 px-3 py-2.5 rounded-lg
                  cursor-pointer text-sm transition-all duration-150
                  ${
                    conv.id === activeId
                      ? 'bg-gray-800/80 text-white'
                      : 'text-gray-400 hover:bg-gray-800/40 hover:text-gray-200'
                  }
                `}
              >
                <svg
                  className="w-4 h-4 shrink-0 opacity-60"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                <span className="truncate flex-1">{conv.title}</span>
                <button
                  id={`delete-chat-${conv.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(conv.id);
                  }}
                  className="opacity-0 group-hover:opacity-100 shrink-0 p-1
                             rounded hover:bg-red-500/20 hover:text-red-400
                             transition-all duration-150"
                  title="Delete chat"
                >
                  <svg
                    className="w-3.5 h-3.5"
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
                </button>
              </div>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-800/60">
            <div className="flex items-center gap-2.5 text-xs text-gray-500">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Powered by Gemini AI
            </div>
          </div>
        </aside>
      </>
    );
  }
);

Sidebar.displayName = 'Sidebar';
export default Sidebar;
