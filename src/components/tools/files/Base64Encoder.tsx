import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { ArrowRight } from 'lucide-react';

export function Base64Encoder() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');

  const handleEncode = () => {
    try {
      const encoded = btoa(input);
      setOutput(encoded);
    } catch (e) {
      setOutput('Error encoding: ' + (e as Error).message);
    }
  };

  const handleDecode = () => {
    try {
      const decoded = atob(input);
      setOutput(decoded);
    } catch (e) {
      setOutput('Error decoding: Invalid Base64 string');
    }
  };

  const handleProcess = () => {
    if (mode === 'encode') {
      handleEncode();
    } else {
      handleDecode();
    }
  };

  return (
    <ToolLayout
      title="Base64 Encoder/Decoder"
      description="Encode and decode Base64 strings"
      category="files"
    >
      <Card>
        <CardHeader>
          <CardTitle>Base64 Encoder/Decoder</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex gap-2">
              <Button
                variant={mode === 'encode' ? 'gradient' : 'outline'}
                onClick={() => setMode('encode')}
              >
                Encode
              </Button>
              <Button
                variant={mode === 'decode' ? 'gradient' : 'outline'}
                onClick={() => setMode('decode')}
              >
                Decode
              </Button>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                {mode === 'encode' ? 'Text to encode:' : 'Base64 to decode:'}
              </label>
              <Textarea
                placeholder={mode === 'encode' ? 'Enter text...' : 'Enter Base64...'}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="min-h-[150px] font-mono text-sm"
              />
            </div>

            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={handleProcess}
            >
              <ArrowRight className="h-5 w-5 mr-2" />
              {mode === 'encode' ? 'Encode' : 'Decode'}
            </Button>

            {output && (
              <div>
                <label className="text-sm font-medium mb-2 block">Output:</label>
                <Textarea
                  value={output}
                  readOnly
                  className="min-h-[150px] font-mono text-sm"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
