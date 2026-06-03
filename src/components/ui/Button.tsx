import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'solid' | 'outline';
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  className?: string;
  download?: boolean;
  style?: React.CSSProperties;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'solid',
  href,
  onClick,
  className = '',
  download,
  style
}) => {
  const btnClass = variant === 'solid' ? 'btn-solid' : 'btn-outline';
  const combinedClass = `${btnClass} ${className}`;

  if (href) {
    return (
      <a 
        href={href} 
        onClick={onClick} 
        className={combinedClass} 
        download={download}
        style={style}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      onClick={onClick} 
      className={combinedClass}
      style={style}
    >
      {children}
    </button>
  );
};

export default Button;
