import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function CaseConverter() {
  const [input, setInput] = useState('');

  return (
    <ToolLayout title="Case Converter" description="Convert text case" category="text">
      <Card>
        <CardHeader><CardTitle>Case Converter</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Enter text..." className="min-h-[200px]" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              <Button variant="gradient" onClick={() => setInput(input.toUpperCase())}>UPPERCASE</Button>
              <Button variant="outline" onClick={() => setInput(input.toLowerCase())}>lowercase</Button>
              <Button variant="outline" onClick={() => setInput(input.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.substr(1).toLowerCase()))}>Title Case</Button>
              <Button variant="outline" onClick={() => setInput(input.split('').map((c, i) => i % 2 ? c.toLowerCase() : c.toUpperCase()).join(''))}>aLtErNaTiNg</Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
