import { useRef, useEffect } from 'react';
import MessageBubble from './MessageBubble';
import InputBar from './InputBar';
import TypingIndicator from './TypingIndicator';
import WelcomeScreen from './WelcomeScreen';

const ChatWindow = ({ conversation, isLoading, onSend, onToggleSidebar, sidebarOpen }) => {
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom on new messages or loading state change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversation?.messages, isLoading]);

  const messages = conversation?.messages || [];

  return (
    <main className="flex-1 flex flex-col min-w-0">
      {/* ─── Header ─── */}
      <header className="h-14 border-b border-gray-800/60 flex items-center px-4 gap-3 bg-gray-950/80 backdrop-blur-md shrink-0">
        <button
          id="toggle-sidebar-btn"
          onClick={onToggleSidebar}
          className="p-2 rounded-lg hover:bg-gray-800 transition-colors"
          title={sidebarOpen ? 'Close sidebar' : 'Open sidebar'}
        >
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {sidebarOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500
                          flex items-center justify-center text-sm font-bold shadow-lg shadow-violet-500/20">
            G
          </div>
          <div>
            <h1 className="text-sm font-semibold leading-tight">Gemini AI</h1>
            <p className="text-[11px] text-gray-500 leading-tight">Always ready to help</p>
          </div>
        </div>
      </header>

      {/* ─── Messages Area ─── */}
      <div className="flex-1 overflow-y-auto" id="messages-container">
        {messages.length === 0 ? (
          <WelcomeScreen onSuggestionClick={onSend} />
        ) : (
          <div className="max-w-3xl mx-auto px-4 py-6 space-y-6">
            {messages.map((msg, idx) => (
              <MessageBubble key={idx} message={msg} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* ─── Input Bar ─── */}
      <InputBar onSend={onSend} isLoading={isLoading} />
    </main>
  );
};

export default ChatWindow;
