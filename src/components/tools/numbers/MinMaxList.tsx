import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function MinMaxList() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ min: number; max: number } | null>(null);

  const calculate = () => {
    const numbers = input.split(/[\n,\s]+/).filter(n => n.trim()).map(Number);
    setResult({
      min: Math.min(...numbers),
      max: Math.max(...numbers)
    });
  };

  return (
    <ToolLayout title="Min/Max of List" description="Find minimum and maximum values" category="numbers">
      <Card>
        <CardHeader><CardTitle>Min/Max Calculator</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter numbers..." className="min-h-[200px]" />
            <Button variant="gradient" onClick={calculate} className="w-full">Calculate</Button>
            {result && (
              <div className="grid grid-cols-2 gap-4">
                <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border text-center">
                  <p className="text-sm text-muted-foreground mb-2">Minimum</p>
                  <p className="text-4xl font-bold text-gradient">{result.min}</p>
                </div>
                <div className="p-6 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border text-center">
                  <p className="text-sm text-muted-foreground mb-2">Maximum</p>
                  <p className="text-4xl font-bold text-gradient">{result.max}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
