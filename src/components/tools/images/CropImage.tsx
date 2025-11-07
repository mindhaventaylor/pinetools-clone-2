import { useState, useRef } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Upload } from 'lucide-react';

export function CropImage() {
  const [image, setImage] = useState<string | null>(null);
  const [processed, setProcessed] = useState<string | null>(null);
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(300);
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

  const cropImage = () => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = width;
      canvas.height = height;
      ctx.drawImage(img, x, y, width, height, 0, 0, width, height);
      setProcessed(canvas.toDataURL());
    };
    img.src = image;
  };

  return (
    <ToolLayout title="Crop Image" description="Crop images to custom dimensions" category="images">
      <Card>
        <CardHeader><CardTitle>Crop Image</CardTitle></CardHeader>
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
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">X Position:</label>
                    <Input type="number" value={x} onChange={(e) => setX(parseInt(e.target.value))} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Y Position:</label>
                    <Input type="number" value={y} onChange={(e) => setY(parseInt(e.target.value))} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Width:</label>
                    <Input type="number" value={width} onChange={(e) => setWidth(parseInt(e.target.value))} />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-2 block">Height:</label>
                    <Input type="number" value={height} onChange={(e) => setHeight(parseInt(e.target.value))} />
                  </div>
                </div>

                <Button variant="gradient" onClick={cropImage} className="w-full">
                  Crop Image
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Original:</p>
                    <img src={image} alt="Original" className="w-full rounded-lg border" />
                  </div>
                  {processed && (
                    <div>
                      <p className="text-sm font-medium mb-2">Cropped:</p>
                      <img src={processed} alt="Processed" className="w-full rounded-lg border" />
                      <a href={processed} download="cropped-image.png" className="block mt-2">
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
