import React from 'react';

interface BadgeProps {
  text: string;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ text, className = '' }) => {
  return (
    <span className={`inline-block bg-dark-brand text-lime-brand px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 ${className}`}>
      {text}
    </span>
  );
};