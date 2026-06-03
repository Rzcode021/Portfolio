import React from 'react';

interface PillProps {
  children: React.ReactNode;
  className?: string;
}

export const Pill: React.FC<PillProps> = ({ children, className = '' }) => {
  return (
    <span className={`pill ${className}`}>
      {children}
    </span>
  );
};

export default Pill;
