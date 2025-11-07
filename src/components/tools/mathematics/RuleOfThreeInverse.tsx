import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function RuleOfThreeInverse() {
  const [a, setA] = useState('');
  const [b, setB] = useState('');
  const [c, setC] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculate = () => {
    const x = (parseFloat(a) * parseFloat(b)) / parseFloat(c);
    setResult(x);
  };

  return (
    <ToolLayout
      title="Rule of Three (Inverse)"
      description="Solve inverse proportion problems"
      category="mathematics"
    >
      <Card>
        <CardHeader>
          <CardTitle>Rule of Three - Inverse Proportion</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="p-4 rounded-lg bg-muted">
              <p className="text-sm text-muted-foreground">
                If A is to B inversely, then C is to X
              </p>
              <p className="text-lg font-mono mt-2">A × B = C × X</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">A:</label>
                <Input
                  type="number"
                  value={a}
                  onChange={(e) => setA(e.target.value)}
                  placeholder="Enter first value"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">B:</label>
                <Input
                  type="number"
                  value={b}
                  onChange={(e) => setB(e.target.value)}
                  placeholder="Enter second value"
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">C:</label>
                <Input
                  type="number"
                  value={c}
                  onChange={(e) => setC(e.target.value)}
                  placeholder="Enter third value"
                />
              </div>
            </div>

            <Button variant="gradient" size="lg" className="w-full" onClick={calculate}>
              Calculate X
            </Button>

            {result !== null && (
              <div className="p-6 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border text-center">
                <p className="text-sm text-muted-foreground mb-2">X =</p>
                <p className="text-5xl font-bold text-gradient">{result.toFixed(2)}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
