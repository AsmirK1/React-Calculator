import React, { useState } from 'react';
import Display from './Display';
import ButtonGrid from './ButtonGrid';
import History from './History';
import { useCalculator } from '../hooks/useCalculator';
import { useKeyboard } from '../hooks/useKeyboard';

const Calculator = () => {
  const [showHistory, setShowHistory] = useState(false);
  
  const {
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
  } = useCalculator();

  // Enable keyboard support
  useKeyboard({
    inputNumber,
    inputDecimal,
    performOperation,
    performEquals,
    clear,
    deleteLast
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="bg-black/20 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/10">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-white">Calculator</h1>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="text-white/70 hover:text-white transition-colors duration-200"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </button>
        </div>

        {/* History Panel */}
        <History history={history} showHistory={showHistory} />

        {/* Display */}
        <Display 
          display={display}
          previousValue={previousValue}
          operation={operation}
        />

        {/* Button Grid */}
        <ButtonGrid
          inputNumber={inputNumber}
          inputDecimal={inputDecimal}
          clear={clear}
          clearEntry={clearEntry}
          deleteLast={deleteLast}
          performOperation={performOperation}
          performEquals={performEquals}
          handleSpecialOperation={handleSpecialOperation}
        />

        {/* Info Row */}
        <div className="mt-3 w-80">
          <div className="text-center">
            <div className="text-white/50 text-xs">
              Use keyboard for quick input
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calculator;