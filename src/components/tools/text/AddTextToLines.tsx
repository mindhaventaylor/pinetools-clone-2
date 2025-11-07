import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

export function AddTextToLines() {
  const [input, setInput] = useState('');
  const [prefix, setPrefix] = useState('');
  const [suffix, setSuffix] = useState('');
  const [output, setOutput] = useState('');

  const addText = () => {
    const lines = input.split('\n');
    const result = lines.map(line => `${prefix}${line}${suffix}`).join('\n');
    setOutput(result);
  };

  return (
    <ToolLayout title="Add Text to Lines" description="Add prefix/suffix to each line" category="text">
      <Card>
        <CardHeader><CardTitle>Add Text to Lines</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter lines..." className="min-h-[200px]" />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Prefix:</label>
                <Input value={prefix} onChange={(e) => setPrefix(e.target.value)} placeholder="Text before each line" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Suffix:</label>
                <Input value={suffix} onChange={(e) => setSuffix(e.target.value)} placeholder="Text after each line" />
              </div>
            </div>
            <Button variant="gradient" onClick={addText} className="w-full">Add Text</Button>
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
