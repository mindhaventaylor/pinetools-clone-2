import { useNavigate } from 'react-router-dom';
import { useTheme } from '@/contexts/ThemeContext';
import { Moon, Sun, Menu } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <button 
          onClick={() => navigate('/')}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <div className="h-8 w-8 rounded-lg bg-gradient-premium" />
          <span className="text-xl font-bold text-gradient">PineTools</span>
        </button>

        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          <button onClick={() => navigate('/mathematics')} className="transition-colors hover:text-primary">
            Mathematics
          </button>
          <button onClick={() => navigate('/colors')} className="transition-colors hover:text-primary">
            Colors
          </button>
          <button onClick={() => navigate('/text')} className="transition-colors hover:text-primary">
            Text & Lists
          </button>
          <button onClick={() => navigate('/numbers')} className="transition-colors hover:text-primary">
            Numbers
          </button>
          <button onClick={() => navigate('/datetime')} className="transition-colors hover:text-primary">
            Date & Time
          </button>
          <button onClick={() => navigate('/images')} className="transition-colors hover:text-primary">
            Images
          </button>
          <button onClick={() => navigate('/randomness')} className="transition-colors hover:text-primary">
            Randomness
          </button>
          <button onClick={() => navigate('/files')} className="transition-colors hover:text-primary">
            Files
          </button>
          <button onClick={() => navigate('/programming')} className="transition-colors hover:text-primary">
            Programming
          </button>
        </nav>

        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="w-9 px-0"
          >
            {theme === 'light' ? (
              <Moon className="h-5 w-5" />
            ) : (
              <Sun className="h-5 w-5" />
            )}
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden w-9 px-0"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t"
          >
            <nav className="container flex flex-col space-y-3 py-4">
              <button onClick={() => handleNavigation('/mathematics')} className="text-sm font-medium hover:text-primary text-left">
                Mathematics
              </button>
              <button onClick={() => handleNavigation('/colors')} className="text-sm font-medium hover:text-primary text-left">
                Colors
              </button>
              <button onClick={() => handleNavigation('/text')} className="text-sm font-medium hover:text-primary text-left">
                Text & Lists
              </button>
              <button onClick={() => handleNavigation('/numbers')} className="text-sm font-medium hover:text-primary text-left">
                Numbers
              </button>
              <button onClick={() => handleNavigation('/datetime')} className="text-sm font-medium hover:text-primary text-left">
                Date & Time
              </button>
              <button onClick={() => handleNavigation('/images')} className="text-sm font-medium hover:text-primary text-left">
                Images
              </button>
              <button onClick={() => handleNavigation('/randomness')} className="text-sm font-medium hover:text-primary text-left">
                Randomness
              </button>
              <button onClick={() => handleNavigation('/files')} className="text-sm font-medium hover:text-primary text-left">
                Files
              </button>
              <button onClick={() => handleNavigation('/programming')} className="text-sm font-medium hover:text-primary text-left">
                Programming
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
