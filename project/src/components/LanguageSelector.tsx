import React from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

import { Code,Star } from 'lucide-react';

interface LanguageSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (language: string) => void;
}

const languages = [
  { name: 'C++', icon: '⚡', popular: true, description: 'Fast execution, STL support' },
  { name: 'Python', icon: '🐍', popular: true, description: 'Clean syntax, easy to read' },
  { name: 'Java', icon: '☕', popular: true, description: 'Object-oriented, platform independent' },
  { name: 'JavaScript', icon: '🌐', popular: true, description: 'Web development, versatile' },
  { name: 'C', icon: '🔧', popular: false, description: 'Low-level, memory control' },
  { name: 'Go', icon: '🚀', popular: false, description: 'Concurrent, simple syntax' },
  { name: 'Rust', icon: '🦀', popular: false, description: 'Memory safe, high performance' },
  { name: 'Swift', icon: '🍎', popular: false, description: 'iOS development, modern syntax' },
];

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({
  isOpen,
  onClose,
  onSelect,
}) => {
  const handleSelect = (language: string) => {
    onSelect(language);
    onClose();
  };

  const popularLanguages = languages.filter(lang => lang.popular);
  const otherLanguages = languages.filter(lang => !lang.popular);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Code className="h-6 w-6 text-primary" />
            Choose Programming Language
          </DialogTitle>
          <DialogDescription>
            Select your preferred programming language for code examples and solutions.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          {/* Popular Languages */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Star className="h-4 w-4 text-yellow-500" />
              <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                Popular Choices
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {popularLanguages.map((lang) => (
                <Button
                  key={lang.name}
                  variant="outline"
                  className="h-auto p-4 flex-col gap-3 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200 group"
                  onClick={() => handleSelect(lang.name)}
                >
                  <div className="flex items-center gap-3 w-full">
                    <span className="text-2xl">{lang.icon}</span>
                    <div className="flex-1 text-left">
                      <div className="font-semibold group-hover:text-primary transition-colors">
                        {lang.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {lang.description}
                      </div>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          {/* Other Languages */}
          <div>
            <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide mb-3">
              Other Languages
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {otherLanguages.map((lang) => (
                <Button
                  key={lang.name}
                  variant="outline"
                  className="h-auto p-4 flex-col gap-3 hover:bg-primary/5 hover:border-primary/30 transition-all duration-200 group"
                  onClick={() => handleSelect(lang.name)}
                >
                  <div className="flex items-center gap-3 w-full">
                    <span className="text-2xl">{lang.icon}</span>
                    <div className="flex-1 text-left">
                      <div className="font-semibold group-hover:text-primary transition-colors">
                        {lang.name}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {lang.description}
                      </div>
                    </div>
                  </div>
                </Button>
              ))}
            </div>
          </div>
        </div>
        
        <div className="flex justify-end pt-4 border-t">
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};