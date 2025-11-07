import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

export function GenerateList() {
  const [start, setStart] = useState('1');
  const [end, setEnd] = useState('100');
  const [step, setStep] = useState('1');
  const [output, setOutput] = useState('');

  const generate = () => {
    const startNum = parseFloat(start);
    const endNum = parseFloat(end);
    const stepNum = parseFloat(step);
    const numbers: number[] = [];
    
    for (let i = startNum; i <= endNum; i += stepNum) {
      numbers.push(i);
    }
    setOutput(numbers.join('\n'));
  };

  return (
    <ToolLayout title="Generate Number List" description="Generate a list of numbers" category="numbers">
      <Card>
        <CardHeader><CardTitle>Generate Number List</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Start:</label>
                <Input type="number" value={start} onChange={(e) => setStart(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">End:</label>
                <Input type="number" value={end} onChange={(e) => setEnd(e.target.value)} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Step:</label>
                <Input type="number" value={step} onChange={(e) => setStep(e.target.value)} />
              </div>
            </div>
            <Button variant="gradient" onClick={generate} className="w-full">Generate</Button>
            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Output:</label>
                <Textarea value={output} readOnly className="min-h-[300px]" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
