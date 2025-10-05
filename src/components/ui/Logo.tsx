import { Link } from 'react-router-dom';
import clsx from 'clsx';
import React from 'react';

// Define the variants for different sizes
const sizeVariants = {
  sm: {
    iconContainer: 'w-7 h-7 mr-2',
    iconSvg: 'w-4 h-4',
    text: 'text-lg',
  },
  md: {
    iconContainer: 'w-8 h-8 mr-3',
    iconSvg: 'w-5 h-5',
    text: 'text-xl',
  },
  lg: {
    iconContainer: 'w-10 h-10 mr-4',
    iconSvg: 'w-6 h-6',
    text: 'text-2xl',
  },
};

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const selectedSize = sizeVariants[size];

  return (
    <Link to="/" className={clsx('flex items-center group', className)}>
      {/* Icon with a modern gradient tied to the primary theme color */}
      <div
        className={clsx(
          'bg-gradient-to-br from-primary to-violet-500 rounded-lg flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg',
          selectedSize.iconContainer
        )}
      >
        {/* Updated, more abstract SVG icon */}
        <svg
          className={clsx('text-primary-foreground', selectedSize.iconSvg)}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
        </svg>
      </div>

      {/* Text with dynamic sizing */}
      <span className={clsx('font-bold text-foreground', selectedSize.text)}>
        TalentFlow
      </span>
    </Link>
  );
};

export default Logo;
