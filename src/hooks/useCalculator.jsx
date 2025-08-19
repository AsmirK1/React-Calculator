import { useState } from 'react';
import { calculate, formatNumber } from '../utils/calculatorUtils';

export const useCalculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [history, setHistory] = useState([]);

  // Handle number input
  const inputNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  // Handle decimal point
  const inputDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  // Clear everything
  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  // Clear entry
  const clearEntry = () => {
    setDisplay('0');
  };

  // Delete last character
  const deleteLast = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay('0');
    }
  };

  // Handle operations
  const performOperation = (nextOperation) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = calculate(currentValue, inputValue, operation);

      setDisplay(`${formatNumber(newValue)}`);
      setPreviousValue(newValue);
    }

    setWaitingForNewValue(true);
    setOperation(nextOperation);
  };

  // Handle equals
  const performEquals = () => {
    if (operation && previousValue !== null) {
      const inputValue = parseFloat(display);
      const newValue = calculate(previousValue, inputValue, operation);
      const calculation = `${previousValue} ${operation} ${inputValue} = ${formatNumber(newValue)}`;
      
      setHistory(prev => [calculation, ...prev.slice(0, 9)]); // Keep last 10 calculations
      setDisplay(`${formatNumber(newValue)}`);
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(true);
    }
  };

  // Handle special operations
  const handleSpecialOperation = (op) => {
    const inputValue = parseFloat(display);
    let result;

    switch (op) {
      case '√':
        result = Math.sqrt(inputValue);
        break;
      case 'x²':
        result = inputValue * inputValue;
        break;
      case '1/x':
        result = inputValue !== 0 ? 1 / inputValue : 0;
        break;
      case '%':
        result = inputValue / 100;
        break;
      case '+/-':
        result = inputValue * -1;
        break;
      default:
        return;
    }

    setDisplay(`${formatNumber(result)}`);
    setWaitingForNewValue(true);
  };

  return {
    display,
    previousValue,
    operation,
    history,
    inputNumber,
    inputDecimal,
    clear,
    clearEntry,
    deleteLast,
    performOperation,
    performEquals,
    handleSpecialOperation
  };
};