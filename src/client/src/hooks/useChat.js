import { useState, useCallback, useRef } from 'react';
import { sendMessage } from '../services/api';
import { WELCOME_MESSAGE, MESSAGE_TYPES } from '../utils/constants';

/**
 * Custom hook for chat functionality
 * @returns {Object} Chat state and methods
 */
export const useChat = () => {
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState('dev'); // Default: dev team
  const abortControllerRef = useRef(null);

  /**
   * Send a user message and get bot response
   */
  const send = useCallback(async (userMessage) => {
    if (!userMessage.trim()) return;

    // Clear any previous error
    setError(null);

    // Create user message object
    const userMsg = {
      id: `user-${Date.now()}`,
      type: MESSAGE_TYPES.USER,
      content: userMessage.trim(),
      timestamp: new Date().toISOString()
    };

    // Add user message to chat
    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Send message to API with selected team
      const botResponse = await sendMessage(userMessage.trim(), selectedTeam);

      // Create bot message object
      const botMsg = {
        id: `bot-${Date.now()}`,
        type: MESSAGE_TYPES.BOT,
        content: botResponse,
        timestamp: new Date().toISOString()
      };

      // Add bot message to chat
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      console.error('Send message error:', err);

      // Create error message
      const errorMsg = {
        id: `error-${Date.now()}`,
        type: MESSAGE_TYPES.ERROR,
        content: err.message || 'Desculpe, ocorreu um erro ao processar sua mensagem. Tente novamente.',
        timestamp: new Date().toISOString()
      };

      setMessages(prev => [...prev, errorMsg]);
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [selectedTeam]);

  /**
   * Clear all messages and start fresh
   */
  const clearMessages = useCallback(() => {
    setMessages([WELCOME_MESSAGE]);
    setError(null);
  }, []);

  /**
   * Cancel ongoing request
   */
  const cancelRequest = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsLoading(false);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage: send,
    clearMessages,
    cancelRequest,
    selectedTeam,
    setSelectedTeam
  };
};
