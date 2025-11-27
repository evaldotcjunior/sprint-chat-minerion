import { AnimatePresence } from 'framer-motion';
import { Message } from './Message';
import { QuickActions } from './QuickActions';
import { TypingIndicator } from '../ui/TypingIndicator';
import { useScrollToBottom } from '../../hooks/useScrollToBottom';

/**
 * Chat messages container with scroll
 * @param {Object} props
 * @param {Array} props.messages - Array of messages
 * @param {boolean} props.isLoading - Loading state
 * @param {Function} props.onQuickAction - Handler for quick actions
 */
export const ChatMessages = ({ messages, isLoading, onQuickAction }) => {
  const scrollRef = useScrollToBottom([messages]);

  // Show quick actions only if we have just the welcome message
  const showQuickActions = messages.length === 1;

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto px-6 py-4 custom-scrollbar"
    >
      <AnimatePresence mode="popLayout">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}

        {showQuickActions && (
          <QuickActions onActionClick={onQuickAction} />
        )}

        {isLoading && <TypingIndicator />}
      </AnimatePresence>
    </div>
  );
};
