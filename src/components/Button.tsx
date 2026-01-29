import type { CSSProperties, ReactNode } from 'react';
import styles from './Button.module.css';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  className?: string;
  style?: CSSProperties;
}

export const Button = ({ children, onClick, variant = 'primary', className = '', style }: ButtonProps) => {
  const variantClass = styles[variant] || styles.primary;
  return (
    <button 
      className={`${styles.button} ${variantClass} ${className}`} 
      onClick={onClick}
      style={style}
    >
      {children}
    </button>
  );
};
