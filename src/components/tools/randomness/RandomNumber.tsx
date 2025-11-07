import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { RefreshCw } from 'lucide-react';

export function RandomNumber() {
  const [min, setMin] = useState('1');
  const [max, setMax] = useState('100');
  const [count, setCount] = useState('1');
  const [results, setResults] = useState<number[]>([]);

  const generate = () => {
    const minNum = parseInt(min);
    const maxNum = parseInt(max);
    const countNum = parseInt(count);
    const numbers: number[] = [];
    
    for (let i = 0; i < countNum; i++) {
      numbers.push(Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum);
    }
    setResults(numbers);
  };

  return (
    <ToolLayout title="Random Number Generator" description="Generate random numbers" category="randomness">
      <Card>
        <CardHeader><CardTitle>Random Number Generator</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Min:</label>
                <Input type="number" value={min} onChange={(e) => setMin(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Max:</label>
                <Input type="number" value={max} onChange={(e) => setMax(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Count:</label>
                <Input type="number" value={count} onChange={(e) => setCount(e.target.value)} />
              </div>
            </div>
            <Button variant="gradient" onClick={generate} className="w-full">
              <RefreshCw className="h-5 w-5 mr-2" /> Generate
            </Button>
            {results.length > 0 && (
              <div className="p-6 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border">
                <p className="text-sm text-muted-foreground mb-2">Results:</p>
                <p className="text-2xl font-bold text-gradient">{results.join(', ')}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
