import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function RemoveDuplicates() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const remove = () => {
    const lines = input.split('\n');
    const unique = [...new Set(lines)];
    setOutput(unique.join('\n'));
  };

  return (
    <ToolLayout title="Remove Duplicate Lines" description="Remove duplicate lines from text" category="text">
      <Card>
        <CardHeader><CardTitle>Remove Duplicate Lines</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter lines..." className="min-h-[200px]" />
            <Button variant="gradient" onClick={remove} className="w-full">Remove Duplicates</Button>
            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Output (Unique Lines):</label>
                <Textarea value={output} readOnly className="min-h-[200px]" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
