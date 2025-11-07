import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function HexConverter() {
  const [decimal, setDecimal] = useState('');
  const [hex, setHex] = useState('');

  const toHex = () => {
    const num = parseInt(decimal);
    setHex(num.toString(16).toUpperCase());
  };

  const toDec = () => {
    const num = parseInt(hex, 16);
    setDecimal(num.toString());
  };

  return (
    <ToolLayout title="Hexadecimal Converter" description="Convert between hexadecimal and decimal" category="numbers">
      <Card>
        <CardHeader><CardTitle>Hexadecimal Converter</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Decimal:</label>
              <div className="flex gap-2">
                <Input type="number" value={decimal} onChange={(e) => setDecimal(e.target.value)} placeholder="Enter decimal number" />
                <Button variant="gradient" onClick={toHex}>To Hex</Button>
              </div>
            </div>
            <div className="text-center text-muted-foreground">⇅</div>
            <div>
              <label className="text-sm font-medium mb-2 block">Hexadecimal:</label>
              <div className="flex gap-2">
                <Input value={hex} onChange={(e) => setHex(e.target.value)} placeholder="Enter hex number" />
                <Button variant="gradient" onClick={toDec}>To Decimal</Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
