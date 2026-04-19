import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000,
  headers: { 'Content-Type': 'application/json' },
});

export const sendMessage = async (message, history) => {
  const response = await api.post('/chat/send', { message, history });
  return response.data.response;
};

export const checkHealth = async () => {
  const response = await api.get('/health');
  return response.data;
};

export default api;
