#!/bin/bash

# Create more color tools
cat > src/components/tools/colors/GradientGenerator.tsx << 'EOF'
import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function GradientGenerator() {
  const [color1, setColor1] = useState('#667eea');
  const [color2, setColor2] = useState('#764ba2');

  return (
    <ToolLayout title="Gradient Generator" description="Create CSS gradients" category="colors">
      <Card>
        <CardHeader><CardTitle>Gradient Generator</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Color 1:</label>
                <Input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="h-12" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Color 2:</label>
                <Input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-12" />
              </div>
            </div>
            <div className="h-48 rounded-xl" style={{ background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)` }} />
            <div className="p-4 rounded-lg bg-muted">
              <p className="text-sm font-mono">background: linear-gradient(135deg, {color1} 0%, {color2} 100%);</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
EOF

# Create more number tools
cat > src/components/tools/numbers/SortNumbers.tsx << 'EOF'
import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function SortNumbers() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const sort = (order: 'asc' | 'desc') => {
    const numbers = input.split(/[\n,\s]+/).filter(n => n.trim()).map(Number);
    const sorted = order === 'asc' ? numbers.sort((a, b) => a - b) : numbers.sort((a, b) => b - a);
    setOutput(sorted.join('\n'));
  };

  return (
    <ToolLayout title="Sort Numbers" description="Sort numbers in ascending or descending order" category="numbers">
      <Card>
        <CardHeader><CardTitle>Sort Numbers</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter numbers (one per line)..." className="min-h-[200px]" />
            <div className="flex gap-2">
              <Button variant="gradient" onClick={() => sort('asc')} className="flex-1">Sort Ascending</Button>
              <Button variant="outline" onClick={() => sort('desc')} className="flex-1">Sort Descending</Button>
            </div>
            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Sorted Numbers:</label>
                <Textarea value={output} readOnly className="min-h-[200px]" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
EOF

cat > src/components/tools/numbers/MinMaxList.tsx << 'EOF'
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
EOF

cat > src/components/tools/numbers/AverageList.tsx << 'EOF'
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
EOF

cat > src/components/tools/datetime/Timer.tsx << 'EOF'
import { useState, useEffect, useRef } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Play, Pause, RotateCcw } from 'lucide-react';

export function Timer() {
  const [minutes, setMinutes] = useState(5);
  const [timeLeft, setTimeLeft] = useState(300);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleReset = () => {
    setTimeLeft(minutes * 60);
    setIsRunning(false);
  };

  return (
    <ToolLayout title="Timer" description="Countdown timer" category="datetime">
      <Card>
        <CardHeader><CardTitle>Countdown Timer</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-8">
            <div>
              <label className="text-sm font-medium mb-2 block">Minutes:</label>
              <Input
                type="number"
                value={minutes}
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setMinutes(val);
                  if (!isRunning) setTimeLeft(val * 60);
                }}
                disabled={isRunning}
              />
            </div>

            <div className="text-center">
              <div className="text-7xl font-bold font-mono text-gradient mb-8">
                {formatTime(timeLeft)}
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Button
                variant={isRunning ? 'outline' : 'gradient'}
                size="lg"
                onClick={() => setIsRunning(!isRunning)}
                className="w-32"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-5 w-5 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-5 w-5 mr-2" />
                    Start
                  </>
                )}
              </Button>
              <Button variant="outline" size="lg" onClick={handleReset} className="w-32">
                <RotateCcw className="h-5 w-5 mr-2" />
                Reset
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
EOF

echo "Tools created successfully!"
