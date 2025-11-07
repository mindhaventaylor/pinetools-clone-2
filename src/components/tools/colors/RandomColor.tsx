import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { RefreshCw, Copy, Check } from 'lucide-react';

export function RandomColor() {
  const [color, setColor] = useState('#667eea');
  const [copied, setCopied] = useState(false);

  const generateRandomColor = () => {
    const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setColor(randomColor);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(color);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const hexToRgb = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const hexToHsl = (hex: string) => {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }

    return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
  };

  return (
    <ToolLayout
      title="Random Color Generator"
      description="Generate random colors with HEX, RGB, and HSL values"
      category="colors"
    >
      <Card>
        <CardHeader>
          <CardTitle>Random Color Generator</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div
              className="w-full h-64 rounded-xl border-4 border-border shadow-lg transition-all"
              style={{ backgroundColor: color }}
            />

            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-muted">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">HEX</p>
                    <p className="text-xl font-mono font-bold">{color}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyToClipboard}
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">RGB</p>
                <p className="text-xl font-mono font-bold">{hexToRgb(color)}</p>
              </div>

              <div className="p-4 rounded-lg bg-muted">
                <p className="text-sm text-muted-foreground">HSL</p>
                <p className="text-xl font-mono font-bold">{hexToHsl(color)}</p>
              </div>
            </div>

            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={generateRandomColor}
            >
              <RefreshCw className="h-5 w-5 mr-2" />
              Generate New Color
            </Button>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
