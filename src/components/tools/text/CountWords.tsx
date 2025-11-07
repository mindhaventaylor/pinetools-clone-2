import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Textarea } from '@/components/ui/Textarea';

export function CountWords() {
  const [text, setText] = useState('');

  const stats = {
    characters: text.length,
    charactersNoSpaces: text.replace(/\s/g, '').length,
    words: text.trim() ? text.trim().split(/\s+/).length : 0,
    lines: text ? text.split('\n').length : 0,
    sentences: text.trim() ? text.split(/[.!?]+/).filter(Boolean).length : 0,
    paragraphs: text.trim() ? text.split(/\n\n+/).filter(Boolean).length : 0,
  };

  return (
    <ToolLayout
      title="Count Words"
      description="Count words, characters, lines, and more in your text"
      category="text"
    >
      <Card>
        <CardHeader>
          <CardTitle>Text Counter</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div>
              <label className="text-sm font-medium mb-2 block">Enter your text:</label>
              <Textarea
                placeholder="Type or paste your text here..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="min-h-[200px] font-mono"
              />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/20 dark:to-cyan-950/20 border">
                <p className="text-sm text-muted-foreground">Words</p>
                <p className="text-3xl font-bold text-gradient">{stats.words}</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-950/20 dark:to-pink-950/20 border">
                <p className="text-sm text-muted-foreground">Characters</p>
                <p className="text-3xl font-bold text-gradient">{stats.characters}</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border">
                <p className="text-sm text-muted-foreground">Characters (no spaces)</p>
                <p className="text-3xl font-bold text-gradient">{stats.charactersNoSpaces}</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950/20 dark:to-orange-950/20 border">
                <p className="text-sm text-muted-foreground">Lines</p>
                <p className="text-3xl font-bold text-gradient">{stats.lines}</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/20 dark:to-pink-950/20 border">
                <p className="text-sm text-muted-foreground">Sentences</p>
                <p className="text-3xl font-bold text-gradient">{stats.sentences}</p>
              </div>
              <div className="p-4 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border">
                <p className="text-sm text-muted-foreground">Paragraphs</p>
                <p className="text-3xl font-bold text-gradient">{stats.paragraphs}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
