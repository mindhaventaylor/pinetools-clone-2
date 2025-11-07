import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function LightenDarken() {
  const [color, setColor] = useState('#667eea');
  const [amount, setAmount] = useState(20);

  const adjustColor = (col: string, amt: number) => {
    const num = parseInt(col.replace('#', ''), 16);
    const r = Math.min(255, Math.max(0, (num >> 16) + amt));
    const g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + amt));
    const b = Math.min(255, Math.max(0, (num & 0x0000FF) + amt));
    return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
  };

  const lighterColor = adjustColor(color, amount);
  const darkerColor = adjustColor(color, -amount);

  return (
    <ToolLayout title="Lighten/Darken Color" description="Adjust color brightness" category="colors">
      <Card>
        <CardHeader><CardTitle>Lighten/Darken Color</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Color:</label>
              <Input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="h-12" />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Amount: {amount}</label>
              <Input type="range" min="0" max="100" value={amount} onChange={(e) => setAmount(parseInt(e.target.value))} />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Lighter</p>
                <div className="h-24 rounded-lg border-2" style={{ backgroundColor: lighterColor }} />
                <p className="text-sm font-mono mt-2">{lighterColor}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Original</p>
                <div className="h-24 rounded-lg border-2" style={{ backgroundColor: color }} />
                <p className="text-sm font-mono mt-2">{color}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Darker</p>
                <div className="h-24 rounded-lg border-2" style={{ backgroundColor: darkerColor }} />
                <p className="text-sm font-mono mt-2">{darkerColor}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
