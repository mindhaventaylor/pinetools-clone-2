import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ToolLayoutProps {
  title: string;
  description: string;
  category: string;
  children: ReactNode;
}

export function ToolLayout({ title, description, category, children }: ToolLayoutProps) {
  return (
    <div className="container py-12 max-w-4xl">
      <Link
        to={`/${category}`}
        className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8"
      >
        <ArrowLeft className="h-4 w-4 mr-1" />
        Back to {category}
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-4xl font-bold mb-2">{title}</h1>
        <p className="text-muted-foreground">{description}</p>
      </motion.div>

      {children}
    </div>
  );
}
