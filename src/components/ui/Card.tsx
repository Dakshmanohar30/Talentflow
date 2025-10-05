import React from 'react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';

// Define the types locally for a self-contained and clear component
interface CardProps {
  children: React.ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
  /** Adds a subtle lift and shadow animation on hover */
  hoverEffect?: boolean;
}

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  padding = 'md',
  hoverEffect = false,
}) => {
  // Variants for padding to keep styling consistent
  const paddingVariants = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <motion.div
      // Use Framer Motion for a subtle animation when the card appears
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      // Use clsx to conditionally combine CSS classes
      className={clsx(
        // Base styles using the theme variables from your index.css
        'h-full bg-card text-card-foreground rounded-xl shadow-sm border border-border',
        // Apply padding based on the prop
        paddingVariants[padding],
        // Conditionally add a beautiful hover effect with a smooth transition
        hoverEffect &&
          'transition-all duration-300 ease-in-out hover:shadow-lg hover:-translate-y-1',
        // Allow for custom classes to be passed in for more flexibility
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default Card;
