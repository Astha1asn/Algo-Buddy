import React, { useState } from 'react';
import { cn } from '@/lib/utils';
import { Message } from '@/store/slices/chatSlice';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { User, Bot, Clock, Copy, Check } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const [copied, setCopied] = useState(false);

  const formatTime = (timestamp: number) =>
    new Date(timestamp).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  /** Custom formatter: converts markdown-like text into React elements */
  const renderMessage = (text: string) => {
    const codeBlockRegex = /```(\w+)?\n?([\s\S]*?)```/g;
    const inlineCodeRegex = /`([^`\n]+)`/g;
    const boldRegex = /\*\*(.*?)\*\*/g;

    // Split into code blocks + normal text
    const parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match;

    while ((match = codeBlockRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parts.push(<p key={lastIndex}>{text.slice(lastIndex, match.index)}</p>);
      }
      const [, language, code] = match;
      parts.push(
        <div
          key={match.index}
          className="code-block bg-muted/80 rounded-lg border my-4 overflow-hidden"
        >
          <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-b">
            <span className="text-xs font-medium text-muted-foreground">
              {language || 'Code'}
            </span>
            <button
              onClick={() => copyToClipboard(code.trim())}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
          <pre className="p-4 overflow-x-auto">
            <code className="text-sm font-mono">{code.trim()}</code>
          </pre>
        </div>
      );
      lastIndex = codeBlockRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      let remaining = text.slice(lastIndex);

      // Replace inline code
      remaining = remaining.replace(
        inlineCodeRegex,
        '<code class="bg-muted/60 px-2 py-1 rounded text-sm font-mono border">$1</code>'
      );

      // Replace bold
      remaining = remaining.replace(boldRegex, '<strong>$1</strong>');

      parts.push(
        <p
          key="remaining"
          dangerouslySetInnerHTML={{ __html: remaining }}
        />
      );
    }

    return parts;
  };

  return (
    <div
      className={cn(
        'flex gap-4 mb-6 animate-in slide-in-from-bottom-2 duration-500',
        message.isUser ? 'justify-end' : 'justify-start'
      )}
    >
      {!message.isUser && (
        <Avatar className="h-10 w-10 mt-1 shrink-0 ring-2 ring-primary/20">
          <AvatarFallback className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground">
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}

      <div
        className={cn(
          'max-w-[85%] sm:max-w-[75%] lg:max-w-[65%]',
          message.isUser ? 'order-first' : ''
        )}
      >
        <Card
          className={cn(
            'shadow-sm transition-all duration-200 hover:shadow-lg border-2',
            message.isUser
              ? 'bg-gradient-to-br from-primary to-primary/90 text-primary-foreground border-primary/20'
              : 'bg-card border-border hover:border-primary/20'
          )}
        >
          <CardContent className="p-5">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">
                  {message.isUser ? 'You' : 'Algo Buddy'}
                </span>
                {message.language && (
                  <Badge
                    variant={message.isUser ? 'secondary' : 'outline'}
                    className="text-xs"
                  >
                    {message.language}
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-xs opacity-60">
                  <Clock className="h-3 w-3" />
                  {formatTime(message.timestamp)}
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 opacity-60 hover:opacity-100"
                  onClick={() => copyToClipboard(message.text)}
                >
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                </Button>
              </div>
            </div>

            <div className="prose prose-sm max-w-none dark:prose-invert">
              {renderMessage(message.text)}
            </div>
          </CardContent>
        </Card>
      </div>

      {message.isUser && (
        <Avatar className="h-10 w-10 mt-1 shrink-0 ring-2 ring-secondary/20">
          <AvatarFallback className="bg-gradient-to-br from-secondary to-secondary/80">
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
};
