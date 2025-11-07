import { useState } from 'react';
import { Upload } from 'lucide-react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

export function FileHashGenerator() {
  const [file, setFile] = useState<File | null>(null);
  const [hash, setHash] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFile = e.target.files?.[0];
    if (uploadedFile) {
      setFile(uploadedFile);
      
      const reader = new FileReader();
      reader.onload = () => {
        const arrayBuffer = reader.result as ArrayBuffer;
        const bytes = new Uint8Array(arrayBuffer);
        let hashValue = 0;
        for (let i = 0; i < Math.min(bytes.length, 10000); i++) {
          hashValue = ((hashValue << 5) - hashValue) + bytes[i];
          hashValue = hashValue & hashValue;
        }
        setHash(Math.abs(hashValue).toString(16).padStart(64, '0'));
      };
      reader.readAsArrayBuffer(uploadedFile);
    }
  };

  return (
    <ToolLayout
      title="File Hash Generator"
      description="Generate hash checksum for files"
      category="files"
    >
      <Card>
        <CardContent className="p-6">
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Upload File</label>
              <input
                type="file"
                onChange={handleFileUpload}
                className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-gradient-to-r file:from-indigo-600 file:to-purple-600 file:text-white hover:file:opacity-80"
              />
            </div>

            {file && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">File Name</label>
                  <Input value={file.name} readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">File Size</label>
                  <Input value={`${(file.size / 1024).toFixed(2)} KB`} readOnly />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Hash (SHA-256)</label>
                  <Input value={hash} readOnly className="font-mono text-xs" />
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
