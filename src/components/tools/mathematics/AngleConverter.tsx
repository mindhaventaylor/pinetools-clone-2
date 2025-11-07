import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function AngleConverter() {
  const [degrees, setDegrees] = useState('');
  const [radians, setRadians] = useState('');

  const convertToRadians = () => {
    const deg = parseFloat(degrees);
    const rad = (deg * Math.PI) / 180;
    setRadians(rad.toString());
  };

  const convertToDegrees = () => {
    const rad = parseFloat(radians);
    const deg = (rad * 180) / Math.PI;
    setDegrees(deg.toString());
  };

  return (
    <ToolLayout
      title="Radians & Degrees Converter"
      description="Convert between radians and degrees"
      category="mathematics"
    >
      <Card>
        <CardHeader>
          <CardTitle>Angle Converter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Degrees:</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={degrees}
                    onChange={(e) => setDegrees(e.target.value)}
                    placeholder="Enter degrees"
                  />
                  <Button variant="gradient" onClick={convertToRadians}>
                    To Radians
                  </Button>
                </div>
              </div>

              <div className="text-center text-muted-foreground">⇅</div>

              <div>
                <label className="text-sm font-medium mb-2 block">Radians:</label>
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={radians}
                    onChange={(e) => setRadians(e.target.value)}
                    placeholder="Enter radians"
                  />
                  <Button variant="gradient" onClick={convertToDegrees}>
                    To Degrees
                  </Button>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-lg bg-muted text-sm">
              <p className="font-medium mb-2">Common Conversions:</p>
              <div className="space-y-1 text-muted-foreground">
                <p>π radians = 180°</p>
                <p>π/2 radians = 90°</p>
                <p>π/4 radians = 45°</p>
                <p>2π radians = 360°</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
