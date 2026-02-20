import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  ...props
}) => {
  const baseStyles = {
    primary: 'bg-rust text-cream hover:bg-yellow hover:text-black',
    secondary: 'bg-black text-cream hover:bg-rust',
    outline: 'bg-transparent border-2 border-black hover:bg-black hover:text-cream',
  };

  return (
    <button
      className={`
        ${baseStyles[variant]}
        px-6 py-3
        font-mono text-xs tracking-wider uppercase
        transition-all duration-200
        ${fullWidth ? 'w-full' : ''}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};