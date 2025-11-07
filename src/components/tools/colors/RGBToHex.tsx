import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function RGBToHex() {
  const [r, setR] = useState(59);
  const [g, setG] = useState(130);
  const [b, setB] = useState(246);
  const [hex, setHex] = useState('#3b82f6');

  const convertToHex = (red: number, green: number, blue: number) => {
    const toHex = (n: number) => {
      const hex = Math.min(255, Math.max(0, n)).toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    };
    setHex(`#${toHex(red)}${toHex(green)}${toHex(blue)}`);
  };

  const handleRChange = (value: number) => {
    setR(value);
    convertToHex(value, g, b);
  };

  const handleGChange = (value: number) => {
    setG(value);
    convertToHex(r, value, b);
  };

  const handleBChange = (value: number) => {
    setB(value);
    convertToHex(r, g, value);
  };

  return (
    <ToolLayout
      title="RGB to HEX Converter"
      description="Convert RGB colors to hexadecimal format"
      category="colors"
    >
      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Red (0-255)</label>
                <Input
                  type="number"
                  min="0"
                  max="255"
                  value={r}
                  onChange={(e) => handleRChange(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Green (0-255)</label>
                <Input
                  type="number"
                  min="0"
                  max="255"
                  value={g}
                  onChange={(e) => handleGChange(Number(e.target.value))}
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Blue (0-255)</label>
                <Input
                  type="number"
                  min="0"
                  max="255"
                  value={b}
                  onChange={(e) => handleBChange(Number(e.target.value))}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">HEX Color</label>
              <div className="flex gap-4 items-center">
                <div
                  className="w-20 h-20 rounded border-2 border-gray-300"
                  style={{ backgroundColor: hex }}
                />
                <Input value={hex} readOnly className="flex-1 font-mono text-lg" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
