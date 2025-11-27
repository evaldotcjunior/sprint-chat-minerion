import { useState, useRef, useEffect } from 'react';
import { Send } from 'lucide-react';
import { Button } from '../ui/Button';

/**
 * Chat input component with send button
 * @param {Object} props
 * @param {Function} props.onSend - Handler for sending message
 * @param {boolean} props.disabled - Disabled state
 */
export const ChatInput = ({ onSend, disabled = false }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
  }, [message]);

  const handleSend = () => {
    if (!message.trim() || disabled) return;

    onSend(message.trim());
    setMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-minerion-dark-secondary border-t border-minerion-dark-tertiary px-6 py-4">
      <div className="flex items-end space-x-3">
        {/* Text input */}
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Digite sua pergunta..."
            disabled={disabled}
            rows={1}
            className="w-full bg-minerion-dark-tertiary text-white placeholder-gray-500 rounded-xl px-4 py-3 pr-12 resize-none focus:outline-none focus:ring-2 focus:ring-minerion-lime disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ maxHeight: '120px' }}
          />

          {/* Character counter (optional) */}
          {message.length > 0 && (
            <div className="absolute bottom-1 right-2 text-xs text-gray-500">
              {message.length}
            </div>
          )}
        </div>

        {/* Send button */}
        <Button
          onClick={handleSend}
          disabled={disabled || !message.trim()}
          variant="primary"
          size="lg"
          className="flex-shrink-0"
          aria-label="Enviar mensagem"
        >
          <Send className="w-5 h-5" />
        </Button>
      </div>

      {/* Hint text */}
      <p className="text-xs text-gray-500 mt-2 text-center">
        Pressione <kbd className="px-1 py-0.5 bg-minerion-dark-tertiary rounded">Enter</kbd> para enviar, <kbd className="px-1 py-0.5 bg-minerion-dark-tertiary rounded">Shift + Enter</kbd> para quebrar linha
      </p>
    </div>
  );
};
