import { useState, useRef } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Upload, FlipHorizontal, FlipVertical } from 'lucide-react';

export function FlipImage() {
  const [image, setImage] = useState<string | null>(null);
  const [flipped, setFlipped] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result as string);
        setFlipped(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const flip = (direction: 'horizontal' | 'vertical') => {
    if (!image || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.save();
      if (direction === 'horizontal') {
        ctx.scale(-1, 1);
        ctx.drawImage(img, -canvas.width, 0);
      } else {
        ctx.scale(1, -1);
        ctx.drawImage(img, 0, -canvas.height);
      }
      ctx.restore();
      
      setFlipped(canvas.toDataURL());
    };
    img.src = image;
  };

  return (
    <ToolLayout title="Flip Image" description="Flip images horizontally or vertically" category="images">
      <Card>
        <CardHeader><CardTitle>Flip Image</CardTitle></CardHeader>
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
                <div className="flex gap-2">
                  <Button variant="gradient" onClick={() => flip('horizontal')} className="flex-1">
                    <FlipHorizontal className="h-4 w-4 mr-2" /> Flip Horizontal
                  </Button>
                  <Button variant="outline" onClick={() => flip('vertical')} className="flex-1">
                    <FlipVertical className="h-4 w-4 mr-2" /> Flip Vertical
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium mb-2">Original:</p>
                    <img src={image} alt="Original" className="w-full rounded-lg border" />
                  </div>
                  {flipped && (
                    <div>
                      <p className="text-sm font-medium mb-2">Flipped:</p>
                      <img src={flipped} alt="Flipped" className="w-full rounded-lg border" />
                      <a href={flipped} download="flipped-image.png" className="block mt-2">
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
