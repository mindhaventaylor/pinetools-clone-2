import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function CSSInliner() {
  const [html, setHtml] = useState('');
  const [css, setCss] = useState('');
  const [output, setOutput] = useState('');

  const inlineCSS = () => {
    setOutput(`<style>${css}</style>\n${html}`);
  };

  return (
    <ToolLayout title="CSS Inliner" description="Inline CSS styles into HTML" category="programming">
      <Card>
        <CardHeader><CardTitle>CSS Inliner</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">HTML:</label>
              <Textarea value={html} onChange={(e) => setHtml(e.target.value)} placeholder="Enter HTML..." className="min-h-[150px] font-mono text-sm" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">CSS:</label>
              <Textarea value={css} onChange={(e) => setCss(e.target.value)} placeholder="Enter CSS..." className="min-h-[150px] font-mono text-sm" />
            </div>
            <Button variant="gradient" onClick={inlineCSS} className="w-full">Inline CSS</Button>
            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Output:</label>
                <Textarea value={output} readOnly className="min-h-[200px] font-mono text-sm" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
