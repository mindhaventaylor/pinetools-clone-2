import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function AverageList() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ average: number; sum: number; count: number } | null>(null);

  const calculate = () => {
    const numbers = input.split(/[\n,\s]+/).filter(n => n.trim()).map(Number);
    const sum = numbers.reduce((a, b) => a + b, 0);
    setResult({
      average: sum / numbers.length,
      sum,
      count: numbers.length
    });
  };

  return (
    <ToolLayout title="Average of List" description="Calculate average of numbers" category="numbers">
      <Card>
        <CardHeader><CardTitle>Average Calculator</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter numbers..." className="min-h-[200px]" />
            <Button variant="gradient" onClick={calculate} className="w-full">Calculate Average</Button>
            {result && (
              <div className="grid grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">Average</p>
                  <p className="text-3xl font-bold text-gradient">{result.average.toFixed(2)}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">Sum</p>
                  <p className="text-3xl font-bold text-gradient">{result.sum}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">Count</p>
                  <p className="text-3xl font-bold text-gradient">{result.count}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
