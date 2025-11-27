import { motion } from 'framer-motion';

/**
 * Reusable Button component with Minerion styling
 * @param {Object} props
 * @param {React.ReactNode} props.children - Button content
 * @param {string} props.variant - Button variant: 'primary', 'secondary', 'ghost'
 * @param {string} props.size - Button size: 'sm', 'md', 'lg'
 * @param {Function} props.onClick - Click handler
 * @param {boolean} props.disabled - Disabled state
 * @param {string} props.className - Additional classes
 */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  disabled = false,
  className = '',
  ...props
}) => {
  const baseStyles = 'font-medium rounded-xl transition-all duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-minerion-lime disabled:opacity-50 disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-minerion-lime text-minerion-dark hover:bg-minerion-lime-hover active:scale-95',
    secondary: 'bg-minerion-dark-secondary text-white border-2 border-minerion-lime hover:bg-minerion-lime hover:text-minerion-dark active:scale-95',
    ghost: 'bg-transparent text-minerion-lime hover:bg-minerion-dark-secondary active:scale-95'
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base'
  };

  const buttonClasses = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={buttonClasses}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
};
