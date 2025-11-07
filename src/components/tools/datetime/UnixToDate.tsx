import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function UnixToDate() {
  const [unix, setUnix] = useState('');
  const [date, setDate] = useState('');

  const convert = () => {
    const timestamp = parseInt(unix);
    const d = new Date(timestamp * 1000);
    setDate(d.toLocaleString());
  };

  const getCurrentUnix = () => {
    setUnix(Math.floor(Date.now() / 1000).toString());
  };

  return (
    <ToolLayout title="Unix to Date Converter" description="Convert Unix timestamp to date and time" category="datetime">
      <Card>
        <CardHeader><CardTitle>Unix Timestamp to Date</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Unix Timestamp:</label>
              <Input
                type="number"
                value={unix}
                onChange={(e) => setUnix(e.target.value)}
                placeholder="Enter Unix timestamp"
              />
              <Button variant="outline" onClick={getCurrentUnix} className="mt-2 w-full">
                Get Current Timestamp
              </Button>
            </div>
            <Button variant="gradient" onClick={convert} className="w-full">Convert to Date</Button>
            {date && (
              <div className="p-6 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border text-center">
                <p className="text-sm text-muted-foreground mb-2">Date & Time</p>
                <p className="text-2xl font-bold text-gradient">{date}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
