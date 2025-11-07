import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function DiffTool() {
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [diff, setDiff] = useState<string>('');

  const compare = () => {
    const lines1 = text1.split('\n');
    const lines2 = text2.split('\n');
    const maxLength = Math.max(lines1.length, lines2.length);
    const differences: string[] = [];

    for (let i = 0; i < maxLength; i++) {
      const line1 = lines1[i] || '';
      const line2 = lines2[i] || '';
      if (line1 !== line2) {
        differences.push(`Line ${i + 1}:`);
        differences.push(`< ${line1}`);
        differences.push(`> ${line2}`);
        differences.push('');
      }
    }

    setDiff(differences.length > 0 ? differences.join('\n') : 'No differences found');
  };

  return (
    <ToolLayout title="Diff/Compare Files" description="Compare two texts side by side" category="programming">
      <Card>
        <CardHeader><CardTitle>Diff/Compare Tool</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Text 1:</label>
                <Textarea value={text1} onChange={(e) => setText1(e.target.value)} placeholder="Enter first text..." className="min-h-[200px] font-mono text-sm" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Text 2:</label>
                <Textarea value={text2} onChange={(e) => setText2(e.target.value)} placeholder="Enter second text..." className="min-h-[200px] font-mono text-sm" />
              </div>
            </div>
            <Button variant="gradient" onClick={compare} className="w-full">Compare</Button>
            {diff && (
              <div>
                <label className="text-sm font-medium mb-2 block">Differences:</label>
                <Textarea value={diff} readOnly className="min-h-[200px] font-mono text-sm" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
