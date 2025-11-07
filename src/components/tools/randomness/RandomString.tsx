import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { RefreshCw } from 'lucide-react';

export function RandomString() {
  const [length, setLength] = useState(20);
  const [count, setCount] = useState(1);
  const [charset, setCharset] = useState('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789');
  const [result, setResult] = useState('');

  const generate = () => {
    const strings: string[] = [];
    for (let i = 0; i < count; i++) {
      let str = '';
      for (let j = 0; j < length; j++) {
        str += charset.charAt(Math.floor(Math.random() * charset.length));
      }
      strings.push(str);
    }
    setResult(strings.join('\n'));
  };

  return (
    <ToolLayout title="Random String Generator" description="Generate random strings" category="randomness">
      <Card>
        <CardHeader><CardTitle>Random String Generator</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Length:</label>
                <Input type="number" value={length} onChange={(e) => setLength(parseInt(e.target.value))} />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Count:</label>
                <Input type="number" value={count} onChange={(e) => setCount(parseInt(e.target.value))} />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Character Set:</label>
              <Input value={charset} onChange={(e) => setCharset(e.target.value)} />
            </div>
            <Button variant="gradient" onClick={generate} className="w-full">
              <RefreshCw className="h-5 w-5 mr-2" /> Generate Strings
            </Button>
            {result && (
              <div>
                <label className="text-sm font-medium mb-2 block">Generated Strings:</label>
                <Textarea value={result} readOnly className="min-h-[200px] font-mono" />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
