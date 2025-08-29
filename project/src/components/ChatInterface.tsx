/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/store/store';
import { 
  addMessage, 
  setLoading, 
  setError, 
  saveCurrentSession,
  createNewSession 
} from '@/store/slices/chatSlice';
import { ChatMessage } from './ChatMessage';
import { ChatInput } from './ChatInput';
import { LanguageSelector } from './LanguageSelector';
import { geminiService } from '@/services/geminiService';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  MessageCircle, 
  Sparkles, 
  AlertTriangle,
  RefreshCcw,
  Code,
  Zap,
  Lightbulb,
} from 'lucide-react';

export const ChatInterface: React.FC = () => {
  const dispatch = useDispatch();
  const { currentSession, isLoading, error } = useSelector((state: RootState) => state.chat);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showLanguageSelector, setShowLanguageSelector] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState<string>('');

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentSession?.messages]);

  useEffect(() => {
    if (!currentSession) {
      dispatch(createNewSession());
    }
  }, [currentSession, dispatch]);

  const handleSendMessage = async (message: string, language?: string) => {
    if (!currentSession) return;

    const userLanguage = language || selectedLanguage;
    
    dispatch(addMessage({
      text: message,
      isUser: true,
      language: userLanguage || undefined,
    }));

    dispatch(setLoading(true));
    dispatch(setError(null));

    try {
     const response = await geminiService.generateResponse(message, { language: userLanguage });
      
      dispatch(addMessage({
        text: response,
        isUser: false,
      }));

      dispatch(saveCurrentSession());
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      dispatch(setError(errorMessage));
    } finally {
      dispatch(setLoading(false));
    }
  };

  const handleLanguageSelect = (language: string) => {
    setSelectedLanguage(language);
    const pendingMessage = (window as any).pendingMessage;
    if (pendingMessage) {
      handleSendMessage(pendingMessage, language);
      (window as any).pendingMessage = null;
    }
  };

  const handleRetry = () => {
    if (currentSession && currentSession.messages.length > 0) {
      const lastUserMessage = [...currentSession.messages]
        .reverse()
        .find(msg => msg.isUser);
      
      if (lastUserMessage) {
        handleSendMessage(lastUserMessage.text, lastUserMessage.language);
      }
    }
  };

  const EmptyState = () => (
    <div className="flex-1 flex items-center justify-center p-8">
      <Card className="max-w-2xl w-full shadow-lg border-2 border-dashed border-muted">
        <CardContent className="p-12 text-center">
          <div className="mb-8">
            <div className="relative mr-5">
              <Lightbulb className="h-20 w-20 mx-auto text-primary mb-6" />
              <div className="absolute -top-2 -right-2 bg-primary text-primary-foreground rounded-full p-2">
                <Sparkles className="h-4 w-4" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
               ALGO BUDDY
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              Your personal AI assistant for mastering Data Structures and Algorithms
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-4 mb-8">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 rounded-xl">
              <MessageCircle className="h-8 w-8 text-blue-600 dark:text-blue-400 mb-3" />
              <h3 className="font-semibold mb-2">Ask Questions</h3>
              <p className="text-sm text-muted-foreground">
                Get detailed explanations for algorithms, data structures, and coding problems
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 rounded-xl">
              <Code className="h-8 w-8 text-green-600 dark:text-green-400 mb-3" />
              <h3 className="font-semibold mb-2">Get Code Solutions</h3>
              <p className="text-sm text-muted-foreground">
                Receive optimized code examples in your preferred programming language
              </p>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 rounded-xl">
              <Zap className="h-8 w-8 text-purple-600 dark:text-purple-400 mb-3" />
              <h3 className="font-semibold mb-2">Learn Complexity</h3>
              <p className="text-sm text-muted-foreground">
                Understand time and space complexity analysis with clear explanations
              </p>
            </div>
          </div>

          <div className="text-sm text-muted-foreground">
            <p className="mb-2">Try asking:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              <code className="px-3 py-1 bg-muted rounded-full">"Explain binary search algorithm"</code>
              <code className="px-3 py-1 bg-muted rounded-full">"Implement quicksort in C++"</code>
              <code className="px-3 py-1 bg-muted rounded-full">"Time complexity of merge sort"</code>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );

  if (!currentSession) {
    return <EmptyState />;
  }

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="flex-1 overflow-hidden">
        <ScrollArea className="h-full">
          <div className="container mx-auto max-w-4xl p-6">
            {currentSession.messages.length === 0 ? (
              <EmptyState />
            ) : (
              <div className="space-y-6 pb-6">
                {currentSession.messages.map((message) => (
                  <ChatMessage key={message.id} message={message} />
                ))}
                
                {error && (
                  <Alert variant="destructive" className="animate-in slide-in-from-bottom-2">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription className="flex items-center justify-between">
                      <span>{error}</span>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={handleRetry}
                        className="ml-2 bg-background hover:bg-muted"
                      >
                        <RefreshCcw className="h-4 w-4 mr-2" />
                        Retry
                      </Button>
                    </AlertDescription>
                  </Alert>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>
        </ScrollArea>
      </div>

      <div className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto max-w-4xl">
          <ChatInput
            onSendMessage={handleSendMessage}
            onRequestLanguage={() => setShowLanguageSelector(true)}
            isLoading={isLoading}
          />
        </div>
      </div>

      <LanguageSelector
        isOpen={showLanguageSelector}
        onClose={() => setShowLanguageSelector(false)}
        onSelect={handleLanguageSelect}
      />
    </div>
  );
};