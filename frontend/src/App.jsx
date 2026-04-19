import { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatWindow from './components/ChatWindow';
import { sendMessage as sendMessageAPI } from './services/api';

let nextId = 2;

function App() {
  const [conversations, setConversations] = useState([
    { id: 1, title: 'New Chat', messages: [] },
  ]);
  const [activeId, setActiveId] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const activeConversation = conversations.find((c) => c.id === activeId);

  const createNewChat = useCallback(() => {
    const newConv = { id: nextId++, title: 'New Chat', messages: [] };
    setConversations((prev) => [newConv, ...prev]);
    setActiveId(newConv.id);
  }, []);

  const deleteChat = useCallback(
    (id) => {
      setConversations((prev) => {
        const filtered = prev.filter((c) => c.id !== id);
        if (filtered.length === 0) {
          const newConv = { id: nextId++, title: 'New Chat', messages: [] };
          setActiveId(newConv.id);
          return [newConv];
        }
        if (id === activeId) {
          setActiveId(filtered[0].id);
        }
        return filtered;
      });
    },
    [activeId]
  );

  const handleSend = useCallback(
    async (text) => {
      if (!text.trim() || isLoading) return;

      const userMessage = { role: 'user', content: text.trim() };

      // Optimistic update: add user message immediately
      setConversations((prev) =>
        prev.map((c) => {
          if (c.id !== activeId) return c;
          const title =
            c.messages.length === 0
              ? text.trim().slice(0, 35) + (text.length > 35 ? '…' : '')
              : c.title;
          return { ...c, messages: [...c.messages, userMessage], title };
        })
      );

      setIsLoading(true);

      try {
        // Build context from current conversation (including the new user message)
        const currentConv = conversations.find((c) => c.id === activeId);
        const fullHistory = [...(currentConv?.messages || []), userMessage];
        // Send only last 20 messages for context efficiency
        const contextHistory = fullHistory.slice(-20);

        const response = await sendMessageAPI(text.trim(), contextHistory);

        const botMessage = { role: 'assistant', content: response };
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== activeId) return c;
            return { ...c, messages: [...c.messages, botMessage] };
          })
        );
      } catch (error) {
        const errorText =
          error.response?.data?.error ||
          (error.code === 'ECONNABORTED'
            ? 'Request timed out. Please try again.'
            : error.message === 'Network Error'
            ? 'Cannot reach the server. Make sure the backend is running on port 5000.'
            : 'Something went wrong. Please try again.');

        const errorMessage = {
          role: 'assistant',
          content: errorText,
          isError: true,
        };
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== activeId) return c;
            return { ...c, messages: [...c.messages, errorMessage] };
          })
        );
      } finally {
        setIsLoading(false);
      }
    },
    [activeId, conversations, isLoading]
  );

  return (
    <div className="flex h-screen bg-gray-950 text-white overflow-hidden">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNewChat={createNewChat}
        onDelete={deleteChat}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen((o) => !o)}
      />
      <ChatWindow
        conversation={activeConversation}
        isLoading={isLoading}
        onSend={handleSend}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        sidebarOpen={sidebarOpen}
      />
    </div>
  );
}

export default App;
