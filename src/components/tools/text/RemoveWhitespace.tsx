import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function RemoveWhitespace() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const removeExtra = () => {
    const result = input.replace(/\s+/g, ' ').trim();
    setOutput(result);
  };

  return (
    <ToolLayout title="Remove Extra Whitespaces" description="Clean up extra whitespace" category="text">
      <Card>
        <CardHeader><CardTitle>Remove Extra Whitespaces</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter text..." className="min-h-[200px]" />
            <Button variant="gradient" onClick={removeExtra} className="w-full">Remove Extra Whitespace</Button>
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
