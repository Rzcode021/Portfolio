import React from 'react';

interface ClayCardProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'md';
  hover?: boolean;
  style?: React.CSSProperties;
}

export const ClayCard: React.FC<ClayCardProps> = ({ 
  children, 
  className = '', 
  size = 'md', 
  hover = false,
  style = {}
}) => {
  // Use pure CSS variables for the complex clay shadows
  const baseClasses = 'relative bg-[var(--card)] border border-[var(--card-border)] overflow-hidden transition-all duration-300';
  
  const sizeClasses = size === 'sm' 
    ? 'rounded-[14px] shadow-[var(--clay-shadow)] backdrop-blur-[8px]'
    : 'rounded-[20px] shadow-[var(--clay-shadow)] backdrop-blur-[10px]';

  const hoverClasses = hover 
    ? 'hover:-translate-y-0.5 hover:shadow-[var(--clay-shadow-lg)] cursor-pointer' 
    : '';

  return (
    <div className={`${baseClasses} ${sizeClasses} ${hoverClasses} ${className}`} style={style}>
      {children}
    </div>
  );
};

export default ClayCard;
