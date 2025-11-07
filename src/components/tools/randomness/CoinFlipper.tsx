import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { motion } from 'framer-motion';

export function CoinFlipper() {
  const [result, setResult] = useState<'heads' | 'tails' | null>(null);

  const flip = () => {
    setResult(Math.random() < 0.5 ? 'heads' : 'tails');
  };

  return (
    <ToolLayout title="Coin Flipper" description="Flip a virtual coin" category="randomness">
      <Card>
        <CardHeader><CardTitle>Coin Flipper</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-8">
            <Button variant="gradient" size="lg" onClick={flip} className="w-full">Flip Coin</Button>
            {result && (
              <motion.div
                initial={{ opacity: 0, scale: 0.5, rotateY: 0 }}
                animate={{ opacity: 1, scale: 1, rotateY: 360 }}
                className="p-12 rounded-full bg-gradient-premium text-white text-center mx-auto max-w-xs aspect-square flex items-center justify-center"
              >
                <p className="text-4xl font-bold capitalize">{result}</p>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
