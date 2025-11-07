import { useState } from 'react';
import { Upload } from 'lucide-react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function AsciiArtConverter() {
  const [image, setImage] = useState<string | null>(null);
  const [density, setDensity] = useState(5);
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
      const charWidth = density;
      const charHeight = density;
      canvas.width = img.width;
      canvas.height = img.height;
      
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      const tempCanvas = document.createElement('canvas');
      const tempCtx = tempCanvas.getContext('2d');
      tempCanvas.width = img.width;
      tempCanvas.height = img.height;
      tempCtx.drawImage(img, 0, 0);
      
      const imageData = tempCtx.getImageData(0, 0, canvas.width, canvas.height);
      const chars = '@%#*+=-:. ';
      
      ctx.fillStyle = '#0f0';
      ctx.font = `${charHeight}px monospace`;
      
      for (let y = 0; y < canvas.height; y += charHeight) {
        for (let x = 0; x < canvas.width; x += charWidth) {
          const i = (y * canvas.width + x) * 4;
          const brightness = (imageData.data[i] + imageData.data[i + 1] + imageData.data[i + 2]) / 3;
          const charIndex = Math.floor((brightness / 255) * (chars.length - 1));
          ctx.fillText(chars[charIndex], x, y + charHeight);
        }
      }
      
      setProcessedImage(canvas.toDataURL('image/png'));
    };
    img.src = image;
  };

  const downloadImage = () => {
    if (!processedImage) return;
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = 'asciiartconverter_output.png';
    link.click();
  };

  return (
    <ToolLayout
      title="ASCII Art Converter"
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
                      Character Density: {density}
                    </label>
                    <input
                      type="range"
                      min="5"
                      max="20"
                      value={density}
                      onChange={(e) => setDensity(Number(e.target.value))}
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