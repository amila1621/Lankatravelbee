import React from 'react';
import Link from 'next/link';

const Button = ({ 
  children, 
  to, 
  onClick, 
  variant = 'primary',
  className = '' 
}) => {
  const baseStyles = 'inline-block font-semibold py-3 px-8 rounded-full transition-colors shadow-md';
  const variants = {
    primary: 'bg-lime-600 hover:bg-lime-700 text-white',
    secondary: 'bg-white hover:bg-gray-50 text-gray-800 border border-gray-200',
    outline: 'bg-transparent hover:bg-white/10 text-white border-2 border-white',
    'outline-white': 'bg-transparent hover:bg-white/10 text-white border-2 border-white'
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  if (to) {
    return <Link href={to} className={styles}>{children}</Link>;
  }

  return (
    <button onClick={onClick} className={styles}>
      {children}
    </button>
  );
};

export default Button;
