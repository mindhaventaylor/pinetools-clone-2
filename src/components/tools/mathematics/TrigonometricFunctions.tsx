import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function TrigonometricFunctions() {
  const [angle, setAngle] = useState('');
  const [unit, setUnit] = useState<'degrees' | 'radians'>('degrees');
  const [results, setResults] = useState<{
    sin: number;
    cos: number;
    tan: number;
  } | null>(null);

  const calculate = () => {
    const angleNum = parseFloat(angle);
    const radians = unit === 'degrees' ? (angleNum * Math.PI) / 180 : angleNum;
    
    setResults({
      sin: Math.sin(radians),
      cos: Math.cos(radians),
      tan: Math.tan(radians),
    });
  };

  return (
    <ToolLayout
      title="Trigonometric Functions"
      description="Calculate sine, cosine, and tangent"
      category="mathematics"
    >
      <Card>
        <CardHeader>
          <CardTitle>Trigonometric Functions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex gap-2">
              <Button
                variant={unit === 'degrees' ? 'gradient' : 'outline'}
                onClick={() => setUnit('degrees')}
              >
                Degrees
              </Button>
              <Button
                variant={unit === 'radians' ? 'gradient' : 'outline'}
                onClick={() => setUnit('radians')}
              >
                Radians
              </Button>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Angle ({unit}):
              </label>
              <Input
                type="number"
                value={angle}
                onChange={(e) => setAngle(e.target.value)}
                placeholder={`Enter angle in ${unit}`}
              />
            </div>

            <Button variant="gradient" size="lg" className="w-full" onClick={calculate}>
              Calculate
            </Button>

            {results && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">sin</p>
                  <p className="text-2xl font-bold text-gradient">{results.sin.toFixed(6)}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">cos</p>
                  <p className="text-2xl font-bold text-gradient">{results.cos.toFixed(6)}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">tan</p>
                  <p className="text-2xl font-bold text-gradient">{results.tan.toFixed(6)}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
