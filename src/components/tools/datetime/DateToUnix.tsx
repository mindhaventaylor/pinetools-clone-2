import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function DateToUnix() {
  const [datetime, setDatetime] = useState('');
  const [unix, setUnix] = useState('');

  const convert = () => {
    const d = new Date(datetime);
    setUnix(Math.floor(d.getTime() / 1000).toString());
  };

  return (
    <ToolLayout title="Date to Unix Converter" description="Convert date and time to Unix timestamp" category="datetime">
      <Card>
        <CardHeader><CardTitle>Date to Unix Timestamp</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Date & Time:</label>
              <Input
                type="datetime-local"
                value={datetime}
                onChange={(e) => setDatetime(e.target.value)}
              />
            </div>
            <Button variant="gradient" onClick={convert} className="w-full">Convert to Unix</Button>
            {unix && (
              <div className="p-6 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border text-center">
                <p className="text-sm text-muted-foreground mb-2">Unix Timestamp</p>
                <p className="text-4xl font-bold text-gradient font-mono">{unix}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
