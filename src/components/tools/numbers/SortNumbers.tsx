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
