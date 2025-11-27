import { ChatHeader } from './ChatHeader';
import { ChatMessages } from './ChatMessages';
import { ChatInput } from './ChatInput';
import { useChat } from '../../hooks/useChat';
import { motion } from 'framer-motion';

/**
 * Main chat container component
 */
export const ChatContainer = () => {
  const { messages, isLoading, sendMessage, selectedTeam, setSelectedTeam } = useChat();

  const handleSendMessage = (message) => {
    sendMessage(message);
  };

  const handleQuickAction = (question) => {
    sendMessage(question);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-screen bg-minerion-dark"
    >
      <ChatHeader selectedTeam={selectedTeam} onTeamChange={setSelectedTeam} />

      <ChatMessages
        messages={messages}
        isLoading={isLoading}
        onQuickAction={handleQuickAction}
      />

      <ChatInput
        onSend={handleSendMessage}
        disabled={isLoading}
      />
    </motion.div>
  );
};
