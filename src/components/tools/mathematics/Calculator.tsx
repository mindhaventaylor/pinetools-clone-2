import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function Calculator() {
  const [display, setDisplay] = useState('0');
  const [operation, setOperation] = useState<string | null>(null);
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [newNumber, setNewNumber] = useState(true);

  const handleNumber = (num: string) => {
    if (newNumber) {
      setDisplay(num);
      setNewNumber(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleOperation = (op: string) => {
    const current = parseFloat(display);
    if (previousValue === null) {
      setPreviousValue(current);
    } else if (operation) {
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    setOperation(op);
    setNewNumber(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : 0;
      default: return b;
    }
  };

  const handleEquals = () => {
    if (operation && previousValue !== null) {
      const current = parseFloat(display);
      const result = calculate(previousValue, current, operation);
      setDisplay(String(result));
      setPreviousValue(null);
      setOperation(null);
      setNewNumber(true);
    }
  };

  const handleClear = () => {
    setDisplay('0');
    setOperation(null);
    setPreviousValue(null);
    setNewNumber(true);
  };

  const handleDecimal = () => {
    if (!display.includes('.')) {
      setDisplay(display + '.');
      setNewNumber(false);
    }
  };

  return (
    <ToolLayout
      title="Calculator"
      description="Basic mathematical operations calculator"
      category="mathematics"
    >
      <Card>
        <CardHeader>
          <CardTitle>Calculator</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Input
              type="text"
              value={display}
              readOnly
              className="text-right text-2xl font-mono h-14"
            />
            
            <div className="grid grid-cols-4 gap-2">
              {['7', '8', '9', '/'].map((btn) => (
                <Button
                  key={btn}
                  onClick={() => btn.match(/\d/) ? handleNumber(btn) : handleOperation(btn)}
                  variant={btn.match(/[+\-*/]/) ? 'gradient' : 'outline'}
                  size="lg"
                  className="text-xl"
                >
                  {btn}
                </Button>
              ))}
              {['4', '5', '6', '*'].map((btn) => (
                <Button
                  key={btn}
                  onClick={() => btn.match(/\d/) ? handleNumber(btn) : handleOperation(btn)}
                  variant={btn.match(/[+\-*/]/) ? 'gradient' : 'outline'}
                  size="lg"
                  className="text-xl"
                >
                  {btn}
                </Button>
              ))}
              {['1', '2', '3', '-'].map((btn) => (
                <Button
                  key={btn}
                  onClick={() => btn.match(/\d/) ? handleNumber(btn) : handleOperation(btn)}
                  variant={btn.match(/[+\-*/]/) ? 'gradient' : 'outline'}
                  size="lg"
                  className="text-xl"
                >
                  {btn}
                </Button>
              ))}
              <Button onClick={() => handleNumber('0')} variant="outline" size="lg" className="text-xl">
                0
              </Button>
              <Button onClick={handleDecimal} variant="outline" size="lg" className="text-xl">
                .
              </Button>
              <Button onClick={handleEquals} variant="gradient" size="lg" className="text-xl">
                =
              </Button>
              <Button onClick={handleOperation.bind(null, '+')} variant="gradient" size="lg" className="text-xl">
                +
              </Button>
              <Button onClick={handleClear} variant="outline" size="lg" className="col-span-4 text-xl border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-950">
                Clear
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
