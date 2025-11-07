import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function SortList() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const sort = (order: 'asc' | 'desc') => {
    const lines = input.split('\n').filter(line => line.trim());
    const sorted = order === 'asc' ? lines.sort() : lines.sort().reverse();
    setOutput(sorted.join('\n'));
  };

  return (
    <ToolLayout title="Sort List" description="Sort lines alphabetically" category="text">
      <Card>
        <CardHeader><CardTitle>Sort List</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Input:</label>
              <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter lines..." className="min-h-[200px]" />
            </div>
            <div className="flex gap-2">
              <Button variant="gradient" onClick={() => sort('asc')} className="flex-1">Sort A-Z</Button>
              <Button variant="outline" onClick={() => sort('desc')} className="flex-1">Sort Z-A</Button>
            </div>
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
