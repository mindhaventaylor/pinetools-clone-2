import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function PercentageCalculator() {
  const [value, setValue] = useState('');
  const [total, setTotal] = useState('');
  const [percentage, setPercentage] = useState('');
  const [result, setResult] = useState<{ percentage?: number; value?: number } | null>(null);
  const [mode, setMode] = useState<'find-percentage' | 'find-value'>('find-percentage');

  const calculate = () => {
    if (mode === 'find-percentage') {
      const pct = (parseFloat(value) / parseFloat(total)) * 100;
      setResult({ percentage: pct });
    } else {
      const val = (parseFloat(percentage) / 100) * parseFloat(total);
      setResult({ value: val });
    }
  };

  return (
    <ToolLayout
      title="Percentage Calculator"
      description="Calculate percentages easily"
      category="mathematics"
    >
      <Card>
        <CardHeader>
          <CardTitle>Percentage Calculator</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex gap-2">
              <Button
                variant={mode === 'find-percentage' ? 'gradient' : 'outline'}
                onClick={() => setMode('find-percentage')}
              >
                Find Percentage
              </Button>
              <Button
                variant={mode === 'find-value' ? 'gradient' : 'outline'}
                onClick={() => setMode('find-value')}
              >
                Find Value
              </Button>
            </div>

            <div className="space-y-4">
              {mode === 'find-percentage' ? (
                <>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Value:</label>
                    <Input
                      type="number"
                      value={value}
                      onChange={(e) => setValue(e.target.value)}
                      placeholder="Enter value"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Total:</label>
                    <Input
                      type="number"
                      value={total}
                      onChange={(e) => setTotal(e.target.value)}
                      placeholder="Enter total"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Percentage (%):</label>
                    <Input
                      type="number"
                      value={percentage}
                      onChange={(e) => setPercentage(e.target.value)}
                      placeholder="Enter percentage"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Total:</label>
                    <Input
                      type="number"
                      value={total}
                      onChange={(e) => setTotal(e.target.value)}
                      placeholder="Enter total"
                    />
                  </div>
                </>
              )}
            </div>

            <Button variant="gradient" size="lg" className="w-full" onClick={calculate}>
              Calculate
            </Button>

            {result && (
              <div className="p-6 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border text-center">
                <p className="text-sm text-muted-foreground mb-2">Result</p>
                <p className="text-5xl font-bold text-gradient">
                  {result.percentage !== undefined
                    ? `${result.percentage.toFixed(2)}%`
                    : result.value?.toFixed(2)}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
