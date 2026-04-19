import { memo, useState } from 'react';

const MessageBubble = memo(({ message }) => {
  const isUser = message.role === 'user';
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API not available
    }
  };

  return (
    <div className={`flex gap-3 animate-fade-in-up ${isUser ? 'flex-row-reverse' : ''}`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-lg shrink-0 flex items-center justify-center
                    text-xs font-bold shadow-lg ${
                      isUser
                        ? 'bg-gradient-to-br from-blue-500 to-cyan-400 shadow-blue-500/20'
                        : 'bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-violet-500/20'
                    }`}
      >
        {isUser ? 'U' : 'G'}
      </div>

      {/* Bubble */}
      <div className={`group relative max-w-[80%] ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
            isUser
              ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-tr-sm'
              : message.isError
              ? 'bg-red-500/10 border border-red-500/20 text-red-300 rounded-tl-sm'
              : 'bg-gray-800/80 text-gray-200 border border-gray-700/30 rounded-tl-sm'
          }`}
        >
          {message.content}
        </div>

        {/* Copy button for bot messages */}
        {!isUser && !message.isError && (
          <button
            onClick={handleCopy}
            className="absolute -bottom-7 left-0 opacity-0 group-hover:opacity-100
                       transition-opacity duration-200 text-xs text-gray-500
                       hover:text-gray-300 flex items-center gap-1 py-1"
            title="Copy to clipboard"
          >
            {copied ? (
              <>
                <svg className="w-3 h-3 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-emerald-400">Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                    d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
                Copy
              </>
            )}
          </button>
        )}
      </div>
    </div>
  );
});

MessageBubble.displayName = 'MessageBubble';
export default MessageBubble;
