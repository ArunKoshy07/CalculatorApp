import React from 'react';
import './Button.css';

interface ButtonProps {
    label: string;
    onClick: (label: string) => void;
    variant?: 'default' | 'accent' | 'wide' | 'tall';
}

const Button: React.FC<ButtonProps> = ({ label, onClick, variant = 'default' }) => {
    return (
        <button
            className={`rustic-btn ${variant}`}
            onClick={() => onClick(label)}
        >
            {label}
        </button>
    );
};

export default Button;
