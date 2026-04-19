import { useState, useRef, useEffect } from 'react';

const InputBar = ({ onSend, isLoading }) => {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 150) + 'px';
    }
  }, [input]);

  // Focus input on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleSubmit = () => {
    if (!input.trim() || isLoading) return;
    onSend(input.trim());
    setInput('');
    // Reset textarea height
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <footer className="border-t border-gray-800/60 bg-gray-950 p-4 shrink-0">
      <div className="max-w-3xl mx-auto">
        <div
          className="flex items-end gap-2 bg-gray-900 rounded-2xl
                     border border-gray-800/60 focus-within:border-gray-600
                     transition-colors duration-200 px-4 py-2.5
                     shadow-lg shadow-black/20"
        >
          <textarea
            ref={textareaRef}
            id="chat-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Message Gemini AI…"
            rows={1}
            className="flex-1 bg-transparent resize-none outline-none text-sm
                       text-white placeholder-gray-500 py-1 max-h-36 leading-relaxed"
            disabled={isLoading}
          />
          <button
            id="send-btn"
            onClick={handleSubmit}
            disabled={!input.trim() || isLoading}
            className="shrink-0 w-8 h-8 rounded-lg
                       bg-gradient-to-r from-violet-600 to-fuchsia-600
                       flex items-center justify-center
                       disabled:opacity-20 disabled:cursor-not-allowed
                       hover:from-violet-500 hover:to-fuchsia-500
                       active:scale-95 transition-all duration-150
                       shadow-md shadow-violet-500/20"
            title="Send message"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M12 19V5m-7 7l7-7 7 7"
              />
            </svg>
          </button>
        </div>
        <p className="text-[11px] text-gray-600 text-center mt-2.5 select-none">
          Gemini AI can make mistakes. Consider checking important information.
        </p>
      </div>
    </footer>
  );
};

export default InputBar;
