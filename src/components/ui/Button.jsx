import React from 'react';

const Button = ({ 
  variant = 'primary', 
  children, 
  className = '',
  ...props 
}) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white',
    edit: 'bg-green-500 hover:bg-green-600 text-white',
    delete: 'bg-red-500 hover:bg-red-600 text-white',
    secondary: 'bg-gray-500 hover:bg-gray-600 text-white',
    outline: 'bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50'
  };
  
  return (
    <button
      className={`px-4 py-2 rounded-md transition-colors font-medium ${variants[variant]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;