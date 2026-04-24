import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Trash2 } from 'lucide-react';
import { useChatContext } from '../context/ChatContext';

export default function ChatDrawer() {
  const { messages, isOpen, isLoading, closeChat, sendMessage, clearChat } = useChatContext();
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Focus input when drawer opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 400);
    }
  }, [isOpen]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    sendMessage(input.trim());
    setInput('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop on mobile */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[90] md:hidden"
            onClick={closeChat}
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[380px] z-[95] flex flex-col bg-navy-800 border-l border-navy-700/50 shadow-2xl"
            role="dialog"
            aria-label="Vox AI Chat Assistant"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-navy-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full gradient-amber flex items-center justify-center text-lg">
                  🗳️
                </div>
                <div>
                  <h3 className="font-sora font-semibold text-text-primary text-sm m-0">Vox</h3>
                  <p className="text-text-muted text-xs m-0">Election Guide AI</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={clearChat}
                  className="p-2 text-text-muted hover:text-danger transition-colors bg-transparent border-none cursor-pointer rounded-lg hover:bg-navy-700/50"
                  aria-label="Clear chat history"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  onClick={closeChat}
                  className="p-2 text-text-muted hover:text-text-primary transition-colors bg-transparent border-none cursor-pointer rounded-lg hover:bg-navy-700/50"
                  aria-label="Close chat"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'gradient-amber text-navy-900 rounded-br-md'
                        : 'bg-navy-700/60 text-text-primary border border-navy-700/50 rounded-bl-md'
                    }`}
                  >
                    <p className="m-0 whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </motion.div>
              ))}

              {/* Typing indicator */}
              {isLoading && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-navy-700/60 border border-navy-700/50 px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex items-center gap-1">
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                      <span className="typing-dot"></span>
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="px-4 py-3 border-t border-navy-700/50">
              <div className="flex items-center gap-2 bg-navy-900 rounded-xl px-3 py-2 border border-navy-700/50 focus-within:border-amber-500/50 transition-colors">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about elections..."
                  className="flex-1 bg-transparent border-none outline-none text-text-primary text-sm placeholder-text-muted font-dm"
                  disabled={isLoading}
                  aria-label="Chat message input"
                />
                <button
                  onClick={handleSend}
                  disabled={isLoading || !input.trim()}
                  className={`p-2 rounded-lg transition-all border-none cursor-pointer ${
                    input.trim() && !isLoading
                      ? 'gradient-amber text-navy-900'
                      : 'bg-navy-700/50 text-text-muted cursor-not-allowed'
                  }`}
                  aria-label="Send message"
                >
                  <Send size={16} />
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
