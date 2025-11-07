import { useState } from 'react';
import { ToolLayout } from '@/components/layout/ToolLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Dices } from 'lucide-react';
import { motion } from 'framer-motion';

export function DiceRoller() {
  const [numDice, setNumDice] = useState(1);
  const [numSides, setNumSides] = useState(6);
  const [results, setResults] = useState<number[]>([]);
  const [total, setTotal] = useState(0);

  const rollDice = () => {
    const newResults: number[] = [];
    for (let i = 0; i < numDice; i++) {
      newResults.push(Math.floor(Math.random() * numSides) + 1);
    }
    setResults(newResults);
    setTotal(newResults.reduce((sum, val) => sum + val, 0));
  };

  return (
    <ToolLayout
      title="Dice Roller"
      description="Roll virtual dice with customizable sides"
      category="randomness"
    >
      <Card>
        <CardHeader>
          <CardTitle>Dice Roller</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Number of Dice:</label>
                <Input
                  type="number"
                  min="1"
                  max="20"
                  value={numDice}
                  onChange={(e) => setNumDice(Math.max(1, parseInt(e.target.value) || 1))}
                />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Number of Sides:</label>
                <Input
                  type="number"
                  min="2"
                  max="100"
                  value={numSides}
                  onChange={(e) => setNumSides(Math.max(2, parseInt(e.target.value) || 6))}
                />
              </div>
            </div>

            <Button
              variant="gradient"
              size="lg"
              className="w-full"
              onClick={rollDice}
            >
              <Dices className="h-5 w-5 mr-2" />
              Roll Dice
            </Button>

            {results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-4"
              >
                <div className="flex flex-wrap gap-3 justify-center">
                  {results.map((result, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.05 }}
                      className="w-16 h-16 rounded-xl bg-gradient-premium flex items-center justify-center text-2xl font-bold text-white shadow-lg"
                    >
                      {result}
                    </motion.div>
                  ))}
                </div>

                <div className="p-6 rounded-lg bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 border text-center">
                  <p className="text-sm text-muted-foreground mb-2">Total</p>
                  <p className="text-5xl font-bold text-gradient">{total}</p>
                </div>
              </motion.div>
            )}
          </div>
        </CardContent>
      </Card>
    </ToolLayout>
  );
}
