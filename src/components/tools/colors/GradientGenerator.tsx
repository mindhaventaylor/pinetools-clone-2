import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function GradientGenerator() {
  const [color1, setColor1] = useState('#667eea');
  const [color2, setColor2] = useState('#764ba2');

  return (
    <ToolLayout title="Gradient Generator" description="Create CSS gradients" category="colors">
      <Card>
        <CardHeader><CardTitle>Gradient Generator</CardTitle></CardHeader>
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
            <div className="h-48 rounded-xl" style={{ background: `linear-gradient(135deg, ${color1} 0%, ${color2} 100%)` }} />
            <div className="p-4 rounded-lg bg-muted">
              <p className="text-sm font-mono">background: linear-gradient(135deg, {color1} 0%, {color2} 100%);</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
