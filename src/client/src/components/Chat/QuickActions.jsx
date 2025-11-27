import { Button } from '../ui/Button';
import { QUICK_ACTIONS } from '../../utils/constants';
import { motion } from 'framer-motion';

/**
 * Quick action buttons for common queries
 * @param {Function} onActionClick - Handler when an action is clicked
 */
export const QuickActions = ({ onActionClick }) => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="mb-6">
      <p className="text-sm text-gray-400 mb-3">Pergunte-me sobre:</p>
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {QUICK_ACTIONS.map((action) => (
          <motion.div key={action.id} variants={item}>
            <Button
              variant="secondary"
              size="md"
              onClick={() => onActionClick(action.question)}
              className="w-full text-left justify-start"
            >
              {action.label}
            </Button>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};
