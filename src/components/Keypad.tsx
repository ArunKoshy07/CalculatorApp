import React from 'react';
import Button from './Button';
import './Keypad.css';

interface KeypadProps {
    onButtonClick: (label: string) => void;
}

const Keypad: React.FC<KeypadProps> = ({ onButtonClick }) => {
    const buttons = [
        ['AC', '+/-', '%', '/'],
        ['7', '8', '9', '*'],
        ['4', '5', '6', '-'],
        ['1', '2', '3', '+'],
        ['0', '.', '=']
    ];

    return (
        <div className="rustic-keypad">
            {buttons.flat().map((btn, index) => {
                let variant: 'default' | 'accent' | 'wide' = 'default';
                if (['/', '*', '-', '+', '='].includes(btn)) variant = 'accent';
                if (btn === '0') variant = 'wide';

                // AC is also accent or special? Let's make it standard but maybe reddish via CSS later if needed.
                // Actually defined accent color in index.css as reddish.

                return (
                    <Button
                        key={index}
                        label={btn}
                        onClick={onButtonClick}
                        variant={variant}
                    />
                );
            })}
        </div>
    );
};

export default Keypad;
