import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function ComplementaryColors() {
  const [color, setColor] = useState('#667eea');

  const getComplementary = (hex: string) => {
    const num = parseInt(hex.replace('#', ''), 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    
    const compR = 255 - r;
    const compG = 255 - g;
    const compB = 255 - b;
    
    return '#' + ((compR << 16) | (compG << 8) | compB).toString(16).padStart(6, '0');
  };

  const complementary = getComplementary(color);

  return (
    <ToolLayout title="Complementary Colors" description="Find complementary color" category="colors">
      <Card>
        <CardHeader><CardTitle>Complementary Color Scheme</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Base Color:</label>
              <Input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-12" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Base Color</p>
                <div className="h-32 rounded-lg border-2" style={{ backgroundColor: color }} />
                <p className="text-sm font-mono mt-2 text-center">{color}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Complementary</p>
                <div className="h-32 rounded-lg border-2" style={{ backgroundColor: complementary }} />
                <p className="text-sm font-mono mt-2 text-center">{complementary}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
