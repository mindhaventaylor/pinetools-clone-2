import { useState, useRef } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Upload } from 'lucide-react';

export function BlurImage() {
  const [image, setImage] = useState<string | null>(null);
  const [processed, setProcessed] = useState<string | null>(null);
  const [blur, setBlur] = useState(5);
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

  const applyBlur = () => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.filter = `blur(${blur}px)`;
      ctx.drawImage(img, 0, 0);
      setProcessed(canvas.toDataURL());
    };
    img.src = image;
  };

  return (
    <ToolLayout title="Blur Image" description="Apply blur effect to images" category="images">
      <Card>
        <CardHeader><CardTitle>Blur Effect</CardTitle></CardHeader>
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
                  <label className="text-sm font-medium mb-2 block">Blur Amount: {blur}px</label>
                  <Input
                    type="range"
                    min="0"
                    max="20"
                    value={blur}
                    onChange={(e) => setBlur(parseInt(e.target.value))}
                  />
                </div>

                <Button variant="gradient" onClick={applyBlur} className="w-full">
                  Apply Blur
                </Button>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Original:</p>
                    <img src={image} alt="Original" className="w-full rounded-lg border" />
                  </div>
                  {processed && (
                    <div>
                      <p className="text-sm font-medium mb-2">Blurred:</p>
                      <img src={processed} alt="Processed" className="w-full rounded-lg border" />
                      <a href={processed} download="blurred-image.png" className="block mt-2">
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
