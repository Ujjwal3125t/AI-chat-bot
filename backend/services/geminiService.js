const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const SYSTEM_INSTRUCTION = `You are a helpful, friendly, and intelligent AI assistant. 
Provide clear, accurate, and well-structured responses. 
Use markdown formatting when appropriate for better readability.
Be concise but thorough.`;

const generateResponse = async (userMessage, history) => {
  const model = genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    systemInstruction: SYSTEM_INSTRUCTION,
  });

  // Convert history to Gemini format (last 20 messages for context window)
  const chatHistory = history
    .slice(-20)
    .filter(msg => msg.content && msg.content.trim())
    .map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    }));

  const chat = model.startChat({
    history: chatHistory,
    generationConfig: {
      maxOutputTokens: 4096,
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
    },
  });

  const result = await chat.sendMessage(userMessage);
  const response = result.response.text();

  if (!response || !response.trim()) {
    throw new Error('Empty response from Gemini API');
  }

  return response;
};

module.exports = { generateResponse };
