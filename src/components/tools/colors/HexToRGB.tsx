import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function HexToRGB() {
  const [hex, setHex] = useState('#3b82f6');
  const [rgb, setRgb] = useState({ r: 59, g: 130, b: 246 });

  const convertToRGB = (hexValue: string) => {
    const cleanHex = hexValue.replace('#', '');
    if (cleanHex.length === 6) {
      const r = parseInt(cleanHex.substring(0, 2), 16);
      const g = parseInt(cleanHex.substring(2, 4), 16);
      const b = parseInt(cleanHex.substring(4, 6), 16);
      setRgb({ r, g, b });
    }
  };

  const handleHexChange = (value: string) => {
    setHex(value);
    convertToRGB(value);
  };

  return (
    <ToolLayout
      title="HEX to RGB Converter"
      description="Convert hexadecimal colors to RGB format"
      category="colors"
    >
      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">HEX Color</label>
              <div className="flex gap-4">
                <input
                  type="color"
                  value={hex}
                  onChange={(e) => handleHexChange(e.target.value)}
                  className="w-20 h-20 rounded cursor-pointer"
                />
                <Input
                  value={hex}
                  onChange={(e) => handleHexChange(e.target.value)}
                  placeholder="#000000"
                  className="flex-1"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Red</label>
                <Input value={rgb.r} readOnly className="font-mono" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Green</label>
                <Input value={rgb.g} readOnly className="font-mono" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Blue</label>
                <Input value={rgb.b} readOnly className="font-mono" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">RGB String</label>
              <Input
                value={`rgb(${ rgb.r}, ${rgb.g}, ${rgb.b})`}
                readOnly
                className="font-mono"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
