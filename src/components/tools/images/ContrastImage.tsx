import { useState, useRef } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Upload } from 'lucide-react';

export function ContrastImage() {
  const [image, setImage] = useState<string | null>(null);
  const [processed, setProcessed] = useState<string | null>(null);
  const [contrast, setContrast] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setProcessed(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const adjustContrast = () => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);
      
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imageData.data;
      const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
      
      for (let i = 0; i < data.length; i += 4) {
        data[i] = Math.max(0, Math.min(255, factor * (data[i] - 128) + 128));
        data[i + 1] = Math.max(0, Math.min(255, factor * (data[i + 1] - 128) + 128));
        data[i + 2] = Math.max(0, Math.min(255, factor * (data[i + 2] - 128) + 128));
      }
      
      ctx.putImageData(imageData, 0, 0);
      setProcessed(canvas.toDataURL());
    };
    img.src = image;
  };

  return (
    <ToolLayout title="Adjust Contrast" description="Change image contrast" category="images">
      <Card>
        <CardHeader><CardTitle>Contrast Adjustment</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="block mb-2">
                <span className="text-sm font-medium">Upload Image:</span>
                <div className="mt-2 flex items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer hover:border-primary">
                  <div className="text-center">
                    <Upload className="mx-auto h-8 w-8 text-muted-foreground" />
                    <span className="mt-2 block text-sm text-muted-foreground">Click to upload</span>
                  </div>
                  <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                </div>
              </label>
            </div>

            {image && (
              <>
                <div>
                  <label className="text-sm font-medium mb-2 block">Contrast: {contrast}</label>
                  <Input
                    type="range"
                    min="-100"
                    max="100"
                    value={contrast}
                    onChange={(e) => setContrast(parseInt(e.target.value))}
                  />
                </div>

                <Button variant="gradient" onClick={adjustContrast} className="w-full">
                  Apply Contrast
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Original:</p>
                    <img src={image} alt="Original" className="w-full rounded-lg border" />
                  </div>
                  {processed && (
                    <div>
                      <p className="text-sm font-medium mb-2">Adjusted:</p>
                      <img src={processed} alt="Processed" className="w-full rounded-lg border" />
                      <a href={processed} download="contrast-adjusted.png" className="block mt-2">
                        <Button variant="outline" className="w-full">Download</Button>
                      </a>
                    </div>
                  )}
                </div>
              </>
            )}
            <canvas ref={canvasRef} className="hidden" />
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
