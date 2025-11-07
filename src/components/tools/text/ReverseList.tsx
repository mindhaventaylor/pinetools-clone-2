import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function ReverseList() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const reverse = () => {
    const lines = input.split('\n');
    setOutput(lines.reverse().join('\n'));
  };

  return (
    <ToolLayout title="Reverse List" description="Reverse the order of lines" category="text">
      <Card>
        <CardHeader><CardTitle>Reverse List</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Input:</label>
              <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter lines..." className="min-h-[200px]" />
            </div>
            <Button variant="gradient" onClick={reverse} className="w-full">Reverse</Button>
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
