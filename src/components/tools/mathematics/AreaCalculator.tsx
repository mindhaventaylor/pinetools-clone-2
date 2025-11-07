import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function AreaCalculator() {
  const [shape, setShape] = useState<'square' | 'rectangle' | 'circle' | 'triangle'>('square');
  const [side, setSide] = useState('');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [radius, setRadius] = useState('');
  const [base, setBase] = useState('');
  const [height, setHeight] = useState('');
  const [result, setResult] = useState<number | null>(null);

  const calculateArea = () => {
    let area = 0;
    switch (shape) {
      case 'square':
        area = parseFloat(side) ** 2;
        break;
      case 'rectangle':
        area = parseFloat(length) * parseFloat(width);
        break;
      case 'circle':
        area = Math.PI * parseFloat(radius) ** 2;
        break;
      case 'triangle':
        area = (parseFloat(base) * parseFloat(height)) / 2;
        break;
    }
    setResult(area);
  };

  return (
    <ToolLayout
      title="Area Calculator"
      description="Calculate area of various shapes"
      category="mathematics"
    >
      <Card>
        <CardHeader>
          <CardTitle>Area Calculator</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex gap-2 flex-wrap">
              {(['square', 'rectangle', 'circle', 'triangle'] as const).map((s) => (
                <Button
                  key={s}
                  variant={shape === s ? 'gradient' : 'outline'}
                  onClick={() => setShape(s)}
                  className="capitalize"
                >
                  {s}
                </Button>
              ))}
            </div>

            <div className="space-y-4">
              {shape === 'square' && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Side Length:</label>
                  <Input
                    type="number"
                    value={side}
                    onChange={(e) => setSide(e.target.value)}
                    placeholder="Enter side length"
                  />
                </div>
              )}

              {shape === 'rectangle' && (
                <>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Length:</label>
                    <Input
                      type="number"
                      value={length}
                      onChange={(e) => setLength(e.target.value)}
                      placeholder="Enter length"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Width:</label>
                    <Input
                      type="number"
                      value={width}
                      onChange={(e) => setWidth(e.target.value)}
                      placeholder="Enter width"
                    />
                  </div>
                </>
              )}

              {shape === 'circle' && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Radius:</label>
                  <Input
                    type="number"
                    value={radius}
                    onChange={(e) => setRadius(e.target.value)}
                    placeholder="Enter radius"
                  />
                </div>
              )}

              {shape === 'triangle' && (
                <>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Base:</label>
                    <Input
                      type="number"
                      value={base}
                      onChange={(e) => setBase(e.target.value)}
                      placeholder="Enter base"
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Height:</label>
                    <Input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value)}
                      placeholder="Enter height"
                    />
                  </div>
                </>
              )}
            </div>

            <Button variant="gradient" size="lg" className="w-full" onClick={calculateArea}>
              Calculate Area
            </Button>

            {result !== null && (
              <div className="p-6 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border text-center">
                <p className="text-sm text-muted-foreground mb-2">Area</p>
                <p className="text-5xl font-bold text-gradient">{result.toFixed(2)}</p>
                <p className="text-sm text-muted-foreground mt-2">square units</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
