import { motion } from 'framer-motion';
import { LoadingDots } from './LoadingDots';

/**
 * Typing indicator shown when bot is processing
 */
export const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="flex items-start space-x-3 mb-4"
    >
      {/* Bot Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-minerion-lime flex items-center justify-center">
        <span className="text-minerion-dark text-sm font-bold">SA</span>
      </div>

      {/* Typing bubble */}
      <div className="bg-minerion-dark-secondary rounded-2xl px-5 py-3 shadow-lg">
        <LoadingDots />
      </div>
    </motion.div>
  );
};
