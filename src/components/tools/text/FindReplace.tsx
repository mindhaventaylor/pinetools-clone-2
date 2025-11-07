import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

export function FindReplace() {
  const [input, setInput] = useState('');
  const [find, setFind] = useState('');
  const [replace, setReplace] = useState('');
  const [output, setOutput] = useState('');

  const doReplace = () => {
    const result = input.split(find).join(replace);
    setOutput(result);
  };

  return (
    <ToolLayout title="Find and Replace" description="Find and replace text" category="text">
      <Card>
        <CardHeader><CardTitle>Find and Replace</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter text..." className="min-h-[150px]" />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Find:</label>
                <Input value={find} onChange={(e) => setFind(e.target.value)} placeholder="Text to find" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Replace with:</label>
                <Input value={replace} onChange={(e) => setReplace(e.target.value)} placeholder="Replacement text" />
              </div>
            </div>
            <Button variant="gradient" onClick={doReplace} className="w-full">Replace All</Button>
            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Output:</label>
                <Textarea value={output} readOnly className="min-h-[150px]" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
