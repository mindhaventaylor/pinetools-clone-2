import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function InvertColor() {
  const [color, setColor] = useState('#667eea');

  const invertHexColor = (hex: string) => {
    const num = parseInt(hex.replace('#', ''), 16);
    const inverted = (0xFFFFFF ^ num).toString(16).padStart(6, '0');
    return '#' + inverted;
  };

  const inverted = invertHexColor(color);

  return (
    <ToolLayout title="Invert Color" description="Invert color values" category="colors">
      <Card>
        <CardHeader><CardTitle>Invert Color</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Color:</label>
              <Input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-12" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Original</p>
                <div className="h-32 rounded-lg border-2" style={{ backgroundColor: color }} />
                <p className="text-sm font-mono mt-2 text-center">{color}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Inverted</p>
                <div className="h-32 rounded-lg border-2" style={{ backgroundColor: inverted }} />
                <p className="text-sm font-mono mt-2 text-center">{inverted}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
