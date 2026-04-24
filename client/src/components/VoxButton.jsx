import { motion } from 'framer-motion';
import { useChatContext } from '../context/ChatContext';

export default function VoxButton() {
  const { toggleChat, isOpen } = useChatContext();

  if (isOpen) return null;

  return (
    <motion.button
      onClick={toggleChat}
      className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-5 py-3 rounded-full gradient-amber text-navy-900 font-dm font-bold text-sm shadow-lg cursor-pointer border-none vox-pulse"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 1 }}
      aria-label="Open Vox AI chat assistant"
    >
      <span className="text-lg">🗳️</span>
      <span>Ask Vox</span>
    </motion.button>
  );
}
