import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-300 text-sm md:text-base";
  
  const variants = {
    primary: "bg-lime-brand text-dark-brand hover:bg-lime-400 border border-transparent",
    outline: "bg-transparent border border-gray-300 text-dark-brand hover:border-dark-brand",
    ghost: "bg-transparent text-dark-brand hover:bg-gray-100",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};