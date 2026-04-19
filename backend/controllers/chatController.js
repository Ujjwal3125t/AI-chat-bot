const { generateResponse } = require('../services/geminiService');

const sendMessage = async (req, res) => {
  try {
    const { message, history } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: 'Message cannot be empty' });
    }

    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your_gemini_api_key_here') {
      return res.status(401).json({ error: 'Gemini API key is not configured. Add your key to the .env file.' });
    }

    const response = await generateResponse(message.trim(), history || []);
    res.json({ response });
  } catch (error) {
    console.error('Chat Controller Error:', error.message);

    if (error.message?.includes('API_KEY') || error.message?.includes('401') || error.message?.includes('403')) {
      return res.status(401).json({ error: 'Invalid or expired API key. Please check your GEMINI_API_KEY.' });
    }

    if (error.message?.includes('timeout') || error.code === 'ETIMEDOUT' || error.code === 'ECONNABORTED') {
      return res.status(504).json({ error: 'Request timed out. Please try again.' });
    }

    if (error.message?.includes('429') || error.message?.includes('quota')) {
      return res.status(429).json({ error: 'API rate limit exceeded. Please wait a moment and try again.' });
    }

    res.status(500).json({ error: 'Failed to generate response. Please try again.' });
  }
};

module.exports = { sendMessage };
