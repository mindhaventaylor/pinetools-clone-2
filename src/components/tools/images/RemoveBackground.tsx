import { useState } from 'react';
import { Upload } from 'lucide-react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

export function RemoveBackground() {
  const [image, setImage] = useState<string | null>(null);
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

  const processImage = () => {
    if (!image) return;
    setProcessedImage(image); // Placeholder
  };

  return (
    <ToolLayout
      title="Remove Background"
      description="Remove background from images (simple threshold)"
      category="images"
    >
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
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
                <img src={image} alt="Original" className="w-full rounded-lg max-w-md mx-auto" />
                <Button onClick={processImage} className="w-full">
                  Process Image
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}