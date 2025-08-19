import React from 'react';

const Button = ({ children, onClick, className = '', variant = 'default', ...props }) => {
  const baseClasses = "h-16 rounded-2xl font-semibold text-lg transition-all duration-200 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl";
  
  const variants = {
    default: "bg-gray-700 hover:bg-gray-600 text-white",
    number: "bg-gray-800 hover:bg-gray-700 text-white",
    operation: "bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white",
    equals: "bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white",
    special: "bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 text-white"
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${className}`}
      onClick={onClick}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;