import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Bot, User, AlertCircle } from 'lucide-react';
import { MESSAGE_TYPES } from '../../utils/constants';
import { SortableTable } from '../ui/SortableTable';

/**
 * Individual message component
 * @param {Object} props
 * @param {Object} props.message - Message object
 */
export const Message = ({ message }) => {
  const isUser = message.type === MESSAGE_TYPES.USER;
  const isError = message.type === MESSAGE_TYPES.ERROR;
  const isBot = message.type === MESSAGE_TYPES.BOT;

  const messageVariants = {
    initial: { opacity: 0, y: 10, scale: 0.95 },
    animate: { opacity: 1, y: 0, scale: 1 },
    exit: { opacity: 0, scale: 0.95 }
  };

  // Format timestamp
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      variants={messageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className={`flex items-start space-x-3 mb-4 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}
    >
      {/* Avatar */}
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-minerion-lime flex items-center justify-center">
          {isError ? (
            <AlertCircle className="w-5 h-5 text-minerion-dark" />
          ) : (
            <Bot className="w-5 h-5 text-minerion-dark" />
          )}
        </div>
      )}

      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-minerion-teal flex items-center justify-center">
          <User className="w-5 h-5 text-white" />
        </div>
      )}

      {/* Message bubble */}
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} max-w-[80%]`}>
        <div
          className={`rounded-2xl px-4 py-3 shadow-lg ${
            isUser
              ? 'bg-minerion-lime text-minerion-dark'
              : isError
              ? 'bg-red-600/20 text-red-200 border border-red-600/50'
              : 'bg-minerion-dark-secondary text-white'
          }`}
        >
          {isBot || isError ? (
            <div className="markdown-content">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  table: SortableTable,
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          ) : (
            <p className="text-sm whitespace-pre-wrap">{message.content}</p>
          )}
        </div>

        {/* Timestamp */}
        <span className="text-xs text-gray-500 mt-1 px-2">
          {formatTime(message.timestamp)}
        </span>
      </div>
    </motion.div>
  );
};
