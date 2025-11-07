import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

export function RepeatText() {
  const [input, setInput] = useState('');
  const [count, setCount] = useState(5);
  const [output, setOutput] = useState('');

  const repeat = () => {
    const repeated = Array(count).fill(input).join('\n');
    setOutput(repeated);
  };

  return (
    <ToolLayout title="Repeat Text" description="Repeat text multiple times" category="text">
      <Card>
        <CardHeader><CardTitle>Repeat Text</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter text to repeat..." className="min-h-[100px]" />
            <div>
              <label className="text-sm font-medium mb-2 block">Repeat Count:</label>
              <Input type="number" value={count} onChange={(e) => setCount(parseInt(e.target.value))} min="1" max="1000" />
            </div>
            <Button variant="gradient" onClick={repeat} className="w-full">Repeat</Button>
            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Output:</label>
                <Textarea value={output} readOnly className="min-h-[200px]" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
