import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';

export function CodeBeautifier() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [lang, setLang] = useState<'html' | 'css' | 'js'>('js');

  const beautify = () => {
    try {
      if (lang === 'js') {
        const formatted = JSON.stringify(eval(`(${input})`), null, 2);
        setOutput(formatted);
      } else {
        setOutput(input);
      }
    } catch (e) {
      setOutput('Error: Invalid code');
    }
  };

  return (
    <ToolLayout title="Code Beautifier" description="Beautify HTML/CSS/JavaScript code" category="programming">
      <Card>
        <CardHeader><CardTitle>Code Beautifier</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['js', 'html', 'css'] as const).map((l) => (
                <Button key={l} variant={lang === l ? 'gradient' : 'outline'} onClick={() => setLang(l)}>
                  {l.toUpperCase()}
                </Button>
              ))}
            </div>
            <Textarea value={input} onChange={(e) => setInput(e.target.value)} placeholder="Paste code..." className="min-h-[200px] font-mono text-sm" />
            <Button variant="gradient" onClick={beautify} className="w-full">Beautify</Button>
            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Beautified Code:</label>
                <Textarea value={output} readOnly className="min-h-[200px] font-mono text-sm" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
