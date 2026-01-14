import React from 'react';

interface PillButtonProps {
  children: React.ReactNode;
  variant?: 'outline' | 'solid' | 'black' | 'ghost';
  className?: string;
  onClick?: () => void;
}

export const PillButton: React.FC<PillButtonProps> = ({ 
  children, 
  variant = 'outline', 
  className = '',
  onClick
}) => {
  const baseStyles = "px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border flex items-center justify-center whitespace-nowrap";
  
  const variants = {
    outline: "border-gray-300 text-gray-800 hover:border-black hover:bg-white bg-transparent",
    solid: "border-transparent bg-white text-black shadow-sm hover:shadow-md",
    black: "border-black bg-black text-white hover:bg-gray-900",
    ghost: "border-transparent hover:bg-gray-100 text-gray-600 hover:text-black px-4"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};