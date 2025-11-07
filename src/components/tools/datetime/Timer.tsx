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
