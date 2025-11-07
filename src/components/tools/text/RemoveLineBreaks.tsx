import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function RemoveLineBreaks() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const removeLineBreaks = () => {
    const result = input.replace(/\n/g, ' ').replace(/\s+/g, ' ').trim();
    setOutput(result);
  };

  return (
    <ToolLayout
      title="Remove Line Breaks"
      description="Remove all line breaks from text"
      category="text"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Input Text</label>
                <Textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter text with line breaks..."
                  rows={12}
                />
              </div>
              <Button onClick={removeLineBreaks} className="w-full">
                Remove Line Breaks
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div>
              <label className="block text-sm font-medium mb-2">Output</label>
              <Textarea
                value={output}
                readOnly
                placeholder="Result will appear here..."
                rows={12}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </ToolLayout>
  );
}
