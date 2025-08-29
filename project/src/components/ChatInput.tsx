import React, { useState, KeyboardEvent } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Send, Code, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onRequestLanguage: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  onRequestLanguage,
  isLoading,
  disabled = false,
}) => {
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (message.trim() && !isLoading && !disabled) {
      // Check if message might need code
      const codeKeywords = [
        'code', 'implement', 'write', 'program', 'algorithm', 'solution',
        'function', 'method', 'class', 'pseudocode', 'syntax', 'example',
        'c++', 'python', 'java', 'javascript', 'c', 'go', 'rust', 'swift'
      ];

      const needsCode = codeKeywords.some(keyword =>
        message.toLowerCase().includes(keyword.toLowerCase())
      );

      if (needsCode) {
        onRequestLanguage();
        // Store the message to send after language selection
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (window as any).pendingMessage = message.trim();
      } else {
        onSendMessage(message.trim());
      }

      setMessage('');
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="p-6">
      <div className="relative">
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <Textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything about Data Structures and Algorithms..."
              className="resize-none min-h-[60px] max-h-40 pr-20 text-base border-2 focus:border-primary/50 transition-all duration-200"
              disabled={isLoading || disabled}
            />
            <div className="absolute right-3 top-3 flex gap-1">
              <Button
                size="sm"
                variant="ghost"
                className="h-8 w-8 p-0 hover:bg-primary/10"
                onClick={onRequestLanguage}
                title="Select programming language"
              >
                <Code className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Button
            onClick={handleSubmit}
            disabled={!message.trim() || isLoading || disabled}
            className={cn(
              "h-[60px] px-6 transition-all duration-200 shadow-lg",
              "hover:scale-105 active:scale-95 disabled:scale-100",
              "bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary"
            )}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <Send className="h-5 w-5" />
            )}
          </Button>
        </div>

        <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
          <p>Press Enter to send, Shift+Enter for new line</p>
          <div className="flex items-center gap-4">
            <span>{message.length}/2000</span>
            {message.trim() && (
              <span className="text-primary font-medium">Ready to send</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
