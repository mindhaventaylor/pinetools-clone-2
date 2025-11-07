import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function BinaryConverter() {
  const [decimal, setDecimal] = useState('');
  const [binary, setBinary] = useState('');

  const toBinary = () => {
    const num = parseInt(decimal);
    setBinary(num.toString(2));
  };

  const toDecimal = () => {
    const num = parseInt(binary, 2);
    setDecimal(num.toString());
  };

  return (
    <ToolLayout title="Binary Converter" description="Convert between binary and decimal" category="numbers">
      <Card>
        <CardHeader><CardTitle>Binary Converter</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Decimal:</label>
              <div className="flex gap-2">
                <Input type="number" value={decimal} onChange={(e) => setDecimal(e.target.value)} placeholder="Enter decimal number" />
                <Button variant="gradient" onClick={toBinary}>To Binary</Button>
              </div>
            </div>
            <div className="text-center text-muted-foreground">⇅</div>
            <div>
              <label className="text-sm font-medium mb-2 block">Binary:</label>
              <div className="flex gap-2">
                <Input value={binary} onChange={(e) => setBinary(e.target.value)} placeholder="Enter binary number" />
                <Button variant="gradient" onClick={toDecimal}>To Decimal</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
