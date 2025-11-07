import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function ConvertToWebP() {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');

  const handleProcess = () => {
    // Placeholder processing
    setOutput('Processed: ' + input);
  };

  return (
    <ToolLayout
      title="Convert to WebP"
      description="Convert images to WebP format for better compression"
      category="images"
    >
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Input
              </label>
              <Input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Enter value..."
                className="w-full"
              />
            </div>

            <Button onClick={handleProcess} className="w-full">
              Process
            </Button>

            {output && (
              <div className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Result
                </h3>
                <p className="text-gray-900 dark:text-white font-mono">
                  {output}
                </p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}