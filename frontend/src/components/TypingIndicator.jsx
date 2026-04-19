const TypingIndicator = () => (
  <div className="flex gap-3 animate-fade-in-up">
    <div
      className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500
                 flex items-center justify-center text-xs font-bold shrink-0
                 shadow-lg shadow-violet-500/20"
    >
      G
    </div>
    <div className="bg-gray-800/80 border border-gray-700/30 rounded-2xl rounded-tl-sm px-5 py-4">
      <div className="flex items-center gap-1.5">
        <div className="w-2 h-2 bg-violet-400 rounded-full typing-dot" />
        <div className="w-2 h-2 bg-violet-400 rounded-full typing-dot" />
        <div className="w-2 h-2 bg-violet-400 rounded-full typing-dot" />
      </div>
    </div>
  </div>
);

export default TypingIndicator;
