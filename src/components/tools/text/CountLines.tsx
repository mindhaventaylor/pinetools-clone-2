import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardContent } from '@/components/ui/Card';
import { Textarea } from '@/components/ui/Textarea';

export function CountLines() {
  const [text, setText] = useState('');
  const [stats, setStats] = useState({ total: 0, nonEmpty: 0, empty: 0 });

  const handleTextChange = (value: string) => {
    setText(value);
    const lines = value.split('\n');
    const nonEmptyLines = lines.filter(line => line.trim().length > 0);
    setStats({
      total: lines.length,
      nonEmpty: nonEmptyLines.length,
      empty: lines.length - nonEmptyLines.length
    });
  };

  return (
    <ToolLayout
      title="Count Lines"
      description="Count total, empty, and non-empty lines"
      category="text"
    >
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6">
            <div>
              <label className="block text-sm font-medium mb-2">Input Text</label>
              <Textarea
                value={text}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="Enter or paste text here..."
                rows={15}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">Statistics</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/20 dark:to-purple-900/20 rounded-lg">
                  <span className="font-medium">Total Lines</span>
                  <span className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">
                    {stats.total}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg">
                  <span className="font-medium">Non-Empty Lines</span>
                  <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {stats.nonEmpty}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-gradient-to-r from-gray-50 to-slate-50 dark:from-gray-900/20 dark:to-slate-900/20 rounded-lg">
                  <span className="font-medium">Empty Lines</span>
                  <span className="text-2xl font-bold text-gray-600 dark:text-gray-400">
                    {stats.empty}
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </ToolLayout>
  );
}
