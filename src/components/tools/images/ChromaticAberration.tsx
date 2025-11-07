import { useState } from 'react';
import { Upload } from 'lucide-react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function ChromaticAberration() {
  const [image, setImage] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [processedImage, setProcessedImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setProcessedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const applyEffect = () => {
    if (!image) return;
    
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      
      // Draw red channel
      ctx.globalCompositeOperation = 'screen';
      ctx.filter = 'sepia(100%) hue-rotate(-60deg)';
      ctx.drawImage(img, -offset, 0);
      
      // Draw green channel
      ctx.filter = 'sepia(100%) hue-rotate(60deg)';
      ctx.drawImage(img, 0, 0);
      
      // Draw blue channel
      ctx.filter = 'sepia(100%) hue-rotate(180deg)';
      ctx.drawImage(img, offset, 0);
      
      setProcessedImage(canvas.toDataURL('image/png'));
    };
    img.src = image;
  };

  const downloadImage = () => {
    if (!processedImage) return;
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = 'chromaticaberration_output.png';
    link.click();
  };

  return (
    <ToolLayout
      title="Chromatic Aberration"
      description="{description}"
      category="images"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Upload Image</h3>
            
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center hover:border-indigo-500 dark:hover:border-indigo-400 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Click to upload an image
                  </p>
                </label>
              </div>

              {image && (
                <div className="space-y-4">
                  <img
                    src={image}
                    alt="Original"
                    className="w-full rounded-lg"
                  />
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Separation Amount: {offset}
                    </label>
                    <input
                      type="range"
                      min="0"
                      max="20"
                      value={offset}
                      onChange={(e) => setOffset(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>

                  <Button onClick={applyEffect} className="w-full">
                    Apply Effect
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Result</h3>
            
            {processedImage ? (
              <div className="space-y-4">
                <img
                  src={processedImage}
                  alt="Processed"
                  className="w-full rounded-lg"
                />
                <Button onClick={downloadImage} className="w-full">
                  Download Image
                </Button>
              </div>
            ) : (
              <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center h-64 flex items-center justify-center">
                <p className="text-gray-500 dark:text-gray-400">
                  Processed image will appear here
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </ToolLayout>
  );
}