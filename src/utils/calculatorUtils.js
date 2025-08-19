// Calculate result based on operation
export const calculate = (firstValue, secondValue, operation) => {
  switch (operation) {
    case '+':
      return firstValue + secondValue;
    case '-':
      return firstValue - secondValue;
    case '×':
      return firstValue * secondValue;
    case '÷':
      return secondValue !== 0 ? firstValue / secondValue : 0;
    case '=':
      return secondValue;
    default:
      return secondValue;
  }
};

// Format number for display (limit decimal places)
export const formatNumber = (number) => {
  return parseFloat(number.toFixed(7));
};

// Check if value is a valid number
export const isValidNumber = (value) => {
  return !isNaN(value) && isFinite(value);
};

// Format calculation for history display
export const formatCalculation = (previousValue, operation, inputValue, result) => {
  return `${previousValue} ${operation} ${inputValue} = ${formatNumber(result)}`;
};