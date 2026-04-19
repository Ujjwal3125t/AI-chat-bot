const suggestions = [
  { icon: '💡', text: 'Explain quantum computing in simple terms' },
  { icon: '✍️', text: 'Write a creative short story about a time traveler' },
  { icon: '🧠', text: 'What are the best practices for learning to code?' },
  { icon: '🔧', text: 'Help me debug a JavaScript async function' },
];

const WelcomeScreen = ({ onSuggestionClick }) => (
  <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 min-h-full">
    {/* Logo */}
    <div
      className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500
                 flex items-center justify-center text-3xl font-bold mb-8
                 shadow-2xl shadow-violet-500/30 animate-pulse-glow"
    >
      G
    </div>

    <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
      How can I help you today?
    </h2>
    <p className="text-gray-500 text-sm mb-10 text-center max-w-md">
      I'm powered by Google Gemini AI. Ask me anything — from coding questions to creative writing.
    </p>

    {/* Suggestion Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl w-full">
      {suggestions.map((s, i) => (
        <button
          key={i}
          id={`suggestion-${i}`}
          onClick={() => onSuggestionClick(s.text)}
          className="flex items-start gap-3 p-4 rounded-xl
                     border border-gray-800/60 bg-gray-900/40
                     hover:bg-gray-800/60 hover:border-gray-700
                     transition-all duration-200 text-left group"
        >
          <span className="text-xl mt-0.5">{s.icon}</span>
          <span className="text-sm text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed">
            {s.text}
          </span>
        </button>
      ))}
    </div>
  </div>
);

export default WelcomeScreen;
