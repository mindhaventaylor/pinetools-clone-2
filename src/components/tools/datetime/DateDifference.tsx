import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function DateDifference() {
  const [date1, setDate1] = useState('');
  const [date2, setDate2] = useState('');
  const [result, setResult] = useState<any>(null);

  const calculate = () => {
    const d1 = new Date(date1);
    const d2 = new Date(date2);
    const diff = Math.abs(d2.getTime() - d1.getTime());
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    setResult({ days, hours, minutes, totalDays: diff / (1000 * 60 * 60 * 24) });
  };

  return (
    <ToolLayout title="Date/Time Difference" description="Calculate difference between two dates" category="datetime">
      <Card>
        <CardHeader><CardTitle>Date/Time Difference Calculator</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Start Date:</label>
              <Input type="datetime-local" value={date1} onChange={(e) => setDate1(e.target.value)} />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">End Date:</label>
              <Input type="datetime-local" value={date2} onChange={(e) => setDate2(e.target.value)} />
            </div>
            <Button variant="gradient" onClick={calculate} className="w-full">Calculate Difference</Button>
            {result && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">Days</p>
                  <p className="text-3xl font-bold text-gradient">{result.days}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">Hours</p>
                  <p className="text-3xl font-bold text-gradient">{result.hours}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">Minutes</p>
                  <p className="text-3xl font-bold text-gradient">{result.minutes}</p>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border text-center">
                  <p className="text-sm text-muted-foreground">Total Days</p>
                  <p className="text-3xl font-bold text-gradient">{result.totalDays.toFixed(2)}</p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
