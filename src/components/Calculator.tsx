import { useState } from 'react';
import Display from './Display';
import Keypad from './Keypad';
import './Calculator.css';

function Calculator() {
    const [displayValue, setDisplayValue] = useState('0');
    const [firstOperand, setFirstOperand] = useState<number | null>(null);
    const [operator, setOperator] = useState<string | null>(null);
    const [waitingForSecondOperand, setWaitingForSecondOperand] = useState(false);

    const calculate = (first: number, second: number, op: string): number => {
        switch (op) {
            case '+': return first + second;
            case '-': return first - second;
            case '*': return first * second;
            case '/': return second !== 0 ? first / second : 0; // Prevent div by zero
            default: return second;
        }
    };

    const handleButtonClick = (label: string) => {
        if (!isNaN(Number(label)) || label === '.') { // Is number or dot
            handleNumber(label);
        } else {
            handleOperator(label);
        }
    };

    const handleNumber = (num: string) => {
        if (waitingForSecondOperand) {
            setDisplayValue(num);
            setWaitingForSecondOperand(false);
        } else {
            setDisplayValue(displayValue === '0' && num !== '.' ? num : displayValue + num);
            // Handle multiple dots?
            if (num === '.') {
                if (displayValue.includes('.')) return; // Already has dot
                if (waitingForSecondOperand) {
                    setDisplayValue('0.');
                    setWaitingForSecondOperand(false);
                }
            }
        }
    };

    const handleOperator = (op: string) => {
        const inputValue = parseFloat(displayValue);

        if (op === 'AC') {
            setDisplayValue('0');
            setFirstOperand(null);
            setOperator(null);
            setWaitingForSecondOperand(false);
            return;
        }

        if (op === '+/-') {
            setDisplayValue(String(inputValue * -1));
            return;
        }

        if (op === '%') {
            setDisplayValue(String(inputValue / 100));
            return;
        }

        if (firstOperand === null) {
            setFirstOperand(inputValue);
        } else if (operator) {
            const result = calculate(firstOperand, inputValue, operator);
            setDisplayValue(String(result));
            setFirstOperand(result);
        }

        setWaitingForSecondOperand(true);
        setOperator(op);

        if (op === '=') {
            setOperator(null);
            setFirstOperand(null); // Reset after equals? Or keep for chaining?
            // Standard calc behavior: if you hit =, it finishes.
            // If we want to chain, we just wait.
            // Actually usually = finishes the sequence.
            setWaitingForSecondOperand(true); // So next number clears
        }
    };

    return (
        <div className="rustic-calculator">
            <div className="screw top-left"></div>
            <div className="screw top-right"></div>
            <div className="screw bottom-left"></div>
            <div className="screw bottom-right"></div>

            <Display value={displayValue} />
            <Keypad onButtonClick={handleButtonClick} />
        </div>
    );
}

export default Calculator;
