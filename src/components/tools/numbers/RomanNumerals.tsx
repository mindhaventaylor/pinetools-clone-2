import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function RomanNumerals() {
  const [decimal, setDecimal] = useState('');
  const [roman, setRoman] = useState('');

  const toRoman = (num: number): string => {
    const vals = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const syms = ['M', 'CM', 'D', 'CD', 'C', 'XC', 'L', 'XL', 'X', 'IX', 'V', 'IV', 'I'];
    let result = '';
    for (let i = 0; i < vals.length; i++) {
      while (num >= vals[i]) {
        result += syms[i];
        num -= vals[i];
      }
    }
    return result;
  };

  const toDecimal = (roman: string): number => {
    const vals: {[key: string]: number} = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let result = 0;
    for (let i = 0; i < roman.length; i++) {
      const curr = vals[roman[i]];
      const next = vals[roman[i + 1]];
      if (next && curr < next) {
        result -= curr;
      } else {
        result += curr;
      }
    }
    return result;
  };

  return (
    <ToolLayout title="Roman Numerals Converter" description="Convert between Roman and decimal numbers" category="numbers">
      <Card>
        <CardHeader><CardTitle>Roman Numerals Converter</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Decimal:</label>
              <div className="flex gap-2">
                <Input type="number" value={decimal} onChange={(e) => setDecimal(e.target.value)} placeholder="Enter number" />
                <Button variant="gradient" onClick={() => setRoman(toRoman(parseInt(decimal)))}>To Roman</Button>
              </div>
            </div>
            <div className="text-center text-muted-foreground">⇅</div>
            <div>
              <label className="text-sm font-medium mb-2 block">Roman:</label>
              <div className="flex gap-2">
                <Input value={roman} onChange={(e) => setRoman(e.target.value.toUpperCase())} placeholder="Enter Roman numeral" />
                <Button variant="gradient" onClick={() => setDecimal(toDecimal(roman).toString())}>To Decimal</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
