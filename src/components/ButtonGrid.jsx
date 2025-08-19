import React from 'react';
import Button from './Button';

const ButtonGrid = ({
  inputNumber,
  inputDecimal,
  clear,
  clearEntry,
  deleteLast,
  performOperation,
  performEquals,
  handleSpecialOperation
}) => {
  return (
    <div className="grid grid-cols-4 gap-3 w-80">
      {/* Row 1 */}
      <Button variant="special" onClick={() => handleSpecialOperation('%')}>%</Button>
      <Button variant="special" onClick={clear}>AC</Button>
      <Button variant="special" onClick={clearEntry}>CE</Button>
      <Button variant="special" onClick={deleteLast}>⌫</Button>

      {/* Row 2 */}
      <Button variant="special" onClick={() => handleSpecialOperation('√')}>√</Button>
      <Button variant="special" onClick={() => handleSpecialOperation('x²')}>x²</Button>
      <Button variant="special" onClick={() => handleSpecialOperation('1/x')}>1/x</Button>
      <Button variant="operation" onClick={() => performOperation('÷')}>÷</Button>

      {/* Row 3 */}
      <Button variant="number" onClick={() => inputNumber(7)}>7</Button>
      <Button variant="number" onClick={() => inputNumber(8)}>8</Button>
      <Button variant="number" onClick={() => inputNumber(9)}>9</Button>
      <Button variant="operation" onClick={() => performOperation('×')}>×</Button>

      {/* Row 4 */}
      <Button variant="number" onClick={() => inputNumber(4)}>4</Button>
      <Button variant="number" onClick={() => inputNumber(5)}>5</Button>
      <Button variant="number" onClick={() => inputNumber(6)}>6</Button>
      <Button variant="operation" onClick={() => performOperation('-')}>−</Button>

      {/* Row 5 */}
      <Button variant="number" onClick={() => inputNumber(1)}>1</Button>
      <Button variant="number" onClick={() => inputNumber(2)}>2</Button>
      <Button variant="number" onClick={() => inputNumber(3)}>3</Button>
      <Button variant="operation" onClick={() => performOperation('+')}>+</Button>

      {/* Row 6 */}
      <Button variant="special" onClick={() => handleSpecialOperation('+/-')}>±</Button>
      <Button variant="number" onClick={() => inputNumber(0)}>0</Button>
      <Button variant="number" onClick={inputDecimal}>.</Button>
      <Button variant="equals" onClick={performEquals}>=</Button>
    </div>
  );
};

export default ButtonGrid;