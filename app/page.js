'use client';

import { useState } from 'react';
import './globals.css';

export default function Calculator() {
  const [display, setDisplay] = useState('0');
  const [previous, setPrevious] = useState(null);
  const [operation, setOperation] = useState(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (newNumber) {
      setDisplay('0.');
      setNewNumber(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  const handleOperation = (op) => {
    const current = parseFloat(display);

    if (previous === null) {
      setPrevious(current);
    } else if (operation) {
      const result = calculate(previous, current, operation);
      setDisplay(String(result));
      setPrevious(result);
    }

    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a, b, op) => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '×': return a * b;
      case '÷': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && previous !== null) {
      const current = parseFloat(display);
      const result = calculate(previous, current, operation);
      setDisplay(String(result));
      setPrevious(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevious(null);
    setOperation(null);
    setNewNumber(true);
  };

  const handleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  return (
    <div className="calculator">
      <div className="display">{display}</div>
      <div className="buttons">
        <button className="btn function" onClick={handleClear}>AC</button>
        <button className="btn function" onClick={handleSign}>+/-</button>
        <button className="btn function" onClick={handlePercent}>%</button>
        <button className="btn operator" onClick={() => handleOperation('÷')}>÷</button>

        <button className="btn" onClick={() => handleNumber('7')}>7</button>
        <button className="btn" onClick={() => handleNumber('8')}>8</button>
        <button className="btn" onClick={() => handleNumber('9')}>9</button>
        <button className="btn operator" onClick={() => handleOperation('×')}>×</button>

        <button className="btn" onClick={() => handleNumber('4')}>4</button>
        <button className="btn" onClick={() => handleNumber('5')}>5</button>
        <button className="btn" onClick={() => handleNumber('6')}>6</button>
        <button className="btn operator" onClick={() => handleOperation('-')}>-</button>

        <button className="btn" onClick={() => handleNumber('1')}>1</button>
        <button className="btn" onClick={() => handleNumber('2')}>2</button>
        <button className="btn" onClick={() => handleNumber('3')}>3</button>
        <button className="btn operator" onClick={() => handleOperation('+')}>+</button>

        <button className="btn zero" onClick={() => handleNumber('0')}>0</button>
        <button className="btn" onClick={handleDecimal}>.</button>
        <button className="btn operator" onClick={handleEquals}>=</button>
      </div>
    </div>
  );
}
