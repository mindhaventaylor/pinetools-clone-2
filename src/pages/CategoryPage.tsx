import { useParams, useNavigate } from 'react-router-dom';
import { toolCategories } from '@/lib/toolCategories';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function CategoryPage() {
  const { categoryId } = useParams<{ categoryId: string }>();
  const navigate = useNavigate();
  const category = toolCategories.find(c => c.id === categoryId);

  if (!category) {
    return (
      <div className="container py-12 text-center">
        <h1 className="text-3xl font-bold mb-4">Category Not Found</h1>
        <Button variant="gradient" onClick={() => navigate('/')}>Go Home</Button>
      </div>
    );
  }

  const Icon = category.icon;

  return (
    <div className="container py-12">
      <button 
        onClick={() => navigate('/')}
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to all categories
      </button>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${category.color}`}>
            <Icon className="h-8 w-8 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">{category.name}</h1>
            <p className="text-muted-foreground">{category.description}</p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {category.tools.map((tool, index) => (
          <motion.div
            key={tool.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card 
              hover 
              className="h-full group cursor-pointer"
              onClick={() => navigate(tool.path)}
            >
              <CardHeader>
                <CardTitle className="flex items-center justify-between text-lg">
                  {tool.name}
                  <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                </CardTitle>
                <CardDescription>{tool.description}</CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
