import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function UUIDGenerator() {
  const [count, setCount] = useState(1);
  const [uuids, setUuids] = useState<string[]>([]);

  const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  };

  const generate = () => {
    const newUuids = Array.from({ length: count }, () => generateUUID());
    setUuids(newUuids);
  };

  return (
    <ToolLayout
      title="UUID Generator"
      description="Generate unique identifiers (UUID v4)"
      category="randomness"
    >
      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Number of UUIDs</label>
              <Input
                type="number"
                min="1"
                max="100"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              />
            </div>

            <Button onClick={generate} className="w-full">
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate UUID{count > 1 ? 's' : ''}
            </Button>

            {uuids.length > 0 && (
              <div>
                <label className="block text-sm font-medium mb-2">
                  Generated UUIDs ({uuids.length})
                </label>
                <div className="space-y-2 max-h-96 overflow-y-auto">
                  {uuids.map((id, index) => (
                    <Input key={index} value={id} readOnly className="font-mono text-sm" />
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
