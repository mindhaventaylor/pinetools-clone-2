import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function BlendColors() {
  const [color1, setColor1] = useState('#667eea');
  const [color2, setColor2] = useState('#764ba2');
  const [ratio, setRatio] = useState(50);

  const blendColors = (c1: string, c2: string, r: number) => {
    const hex1 = parseInt(c1.replace('#', ''), 16);
    const hex2 = parseInt(c2.replace('#', ''), 16);
    
    const r1 = (hex1 >> 16) & 255;
    const g1 = (hex1 >> 8) & 255;
    const b1 = hex1 & 255;
    
    const r2 = (hex2 >> 16) & 255;
    const g2 = (hex2 >> 8) & 255;
    const b2 = hex2 & 255;
    
    const ratio1 = r / 100;
    const ratio2 = 1 - ratio1;
    
    const r3 = Math.round(r1 * ratio2 + r2 * ratio1);
    const g3 = Math.round(g1 * ratio2 + g2 * ratio1);
    const b3 = Math.round(b1 * ratio2 + b2 * ratio1);
    
    return '#' + ((r3 << 16) | (g3 << 8) | b3).toString(16).padStart(6, '0');
  };

  const blended = blendColors(color1, color2, ratio);

  return (
    <ToolLayout title="Blend Colors" description="Blend two colors together" category="colors">
      <Card>
        <CardHeader><CardTitle>Blend Colors</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Color 1:</label>
                <Input type="color" value={color1} onChange={(e) => setColor1(e.target.value)} className="h-12" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Color 2:</label>
                <Input type="color" value={color2} onChange={(e) => setColor2(e.target.value)} className="h-12" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Blend Ratio: {ratio}%</label>
              <Input type="range" min="0" max="100" value={ratio} onChange={(e) => setRatio(parseInt(e.target.value))} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Color 1</p>
                <div className="h-24 rounded-lg border-2" style={{ backgroundColor: color1 }} />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Blended</p>
                <div className="h-24 rounded-lg border-2" style={{ backgroundColor: blended }} />
                <p className="text-sm font-mono mt-2 text-center">{blended}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Color 2</p>
                <div className="h-24 rounded-lg border-2" style={{ backgroundColor: color2 }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
