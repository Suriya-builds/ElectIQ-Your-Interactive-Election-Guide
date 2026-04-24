import { createContext, useContext, useState, useCallback } from 'react';
import axios from 'axios';

const ChatContext = createContext(null);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const WELCOME_MESSAGE = {
  role: 'assistant',
  content: "Hi! I'm Vox, your election guide. 🗳️ Ask me anything about how elections work — from voter registration to how votes are counted. I'm here to help you navigate democracy!",
};

export function ChatProvider({ children }) {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const toggleChat = useCallback(() => {
    setIsOpen(prev => !prev);
  }, []);

  const openChat = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closeChat = useCallback(() => {
    setIsOpen(false);
  }, []);

  const sendMessage = useCallback(async (userText) => {
    if (!userText.trim()) return;

    const userMessage = { role: 'user', content: userText };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Build chat history (exclude the welcome message for API)
      const apiMessages = [...messages.filter(m => m !== WELCOME_MESSAGE), userMessage]
        .map(m => ({ role: m.role, content: m.content }));

      const response = await axios.post(`${API_URL}/api/chat`, {
        messages: apiMessages,
      });

      const assistantMessage = {
        role: 'assistant',
        content: response.data.message || response.data.fallback || "I'm not sure how to respond to that. Try asking me about voter registration, the election timeline, or how votes are counted!",
      };

      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        role: 'assistant',
        content: error?.response?.data?.fallback || "I'm having trouble connecting right now. Try again in a moment, or explore the app's guides and glossary for answers!",
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [messages]);

  const prefillAndOpen = useCallback((text) => {
    setIsOpen(true);
    // Small delay so the drawer opens first
    setTimeout(() => {
      sendMessage(text);
    }, 300);
  }, [sendMessage]);

  const clearChat = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
  }, []);

  return (
    <ChatContext.Provider value={{
      messages,
      isOpen,
      isLoading,
      toggleChat,
      openChat,
      closeChat,
      sendMessage,
      prefillAndOpen,
      clearChat,
    }}>
      {children}
    </ChatContext.Provider>
  );
}

export function useChatContext() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
}
