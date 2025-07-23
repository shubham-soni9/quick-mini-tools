import React, { useState } from 'react';
import CalculatorDisplay from './CalculatorDisplay.svelte';

interface CalculatorProps {
  title?: string;
}

export default function Calculator({ title = "Multi-Framework Calculator" }: CalculatorProps) {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
      return;
    }

    if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(String(newValue));
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperation);
  };

  const calculate = (firstValue: number, secondValue: number, operation: string): number => {
    switch (operation) {
      case '+':
        return firstValue + secondValue;
      case '-':
        return firstValue - secondValue;
      case '×':
        return firstValue * secondValue;
      case '÷':
        return firstValue / secondValue;
      default:
        return secondValue;
    }
  };

  const handleEquals = () => {
    if (!previousValue || !operation) return;

    const inputValue = parseFloat(display);
    const newValue = calculate(previousValue, inputValue, operation);

    setDisplay(String(newValue));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title text-2xl mb-4">{title}</h2>
        <p className="text-sm text-gray-600 mb-4">
          This calculator demonstrates React and Svelte components working together
        </p>

        {/* Svelte Component for Display */}
        <div className="mb-4">
          <CalculatorDisplay 
            value={display}
            operation={operation}
            previousValue={previousValue}
          />
        </div>

        {/* React Buttons */}
        <div className="grid grid-cols-4 gap-2">
          {/* Row 1 */}
          <button 
            className="btn btn-outline btn-lg" 
            onClick={clear}
          >
            C
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => performOperation('÷')}
          >
            ÷
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => performOperation('×')}
          >
            ×
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => performOperation('-')}
          >
            -
          </button>

          {/* Row 2 */}
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('7')}
          >
            7
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('8')}
          >
            8
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('9')}
          >
            9
          </button>
          <button 
            className="btn btn-outline btn-lg row-span-2" 
            onClick={() => performOperation('+')}
          >
            +
          </button>

          {/* Row 3 */}
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('4')}
          >
            4
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('5')}
          >
            5
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('6')}
          >
            6
          </button>

          {/* Row 4 */}
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('1')}
          >
            1
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('2')}
          >
            2
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={() => inputDigit('3')}
          >
            3
          </button>

          {/* Row 5 */}
          <button 
            className="btn btn-outline btn-lg col-span-2" 
            onClick={() => inputDigit('0')}
          >
            0
          </button>
          <button 
            className="btn btn-outline btn-lg" 
            onClick={inputDecimal}
          >
            .
          </button>
          <button 
            className="btn btn-primary btn-lg" 
            onClick={handleEquals}
          >
            =
          </button>
        </div>

        <div className="alert alert-info mt-4">
          <span>
            <strong>Framework Integration:</strong> Display uses Svelte, buttons use React
          </span>
        </div>
      </div>
    </div>
  );
} 