
'use client';
import { useState, useTransition, useRef, useEffect, useActionState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { interviewSimulatorAction } from '@/app/actions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type Message = {
  role: 'user' | 'assistant';
  content: string;
  feedback?: {
    score: number;
    suggestedImprovements: string;
  };
};

const initialState = {
  message: '',
  response: null,
};

export default function InterviewSimulatorPage() {
  const [jobDescription, setJobDescription] = useState('');
  const [conversation, setConversation] = useState<Message[]>([]);
  const [userInput, setUserInput] = useState('');
  const [sessionStarted, setSessionStarted] = useState(false);
  const [isPending, startTransition] = useTransition();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const userAvatar = PlaceHolderImages.find(p => p.id === 'user-avatar');

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [conversation]);

  const handleStartSession = () => {
    if (!jobDescription) return;
    setSessionStarted(true);
    setConversation([
      {
        role: 'assistant',
        content: `Great! Let's start the interview for the ${jobDescription} role. My first question is: "Can you tell me about yourself and why you're interested in this position?"`,
      },
    ]);
  };
  
  const handleSendMessage = async () => {
    if (!userInput.trim()) return;

    const userMessage: Message = { role: 'user', content: userInput };
    setConversation(prev => [...prev, userMessage]);
    setUserInput('');

    startTransition(async () => {
      const pastPerformance = conversation
        .filter(m => m.role === 'user')
        .map(m => `User: ${m.content}`)
        .join('\n');
        
      const response = await interviewSimulatorAction({
        jobDescription,
        studentResponse: userInput,
        pastPerformance,
      });

      if (response.response) {
        const assistantMessage: Message = {
          role: 'assistant',
          content: response.response.feedback,
          feedback: {
            score: response.response.score,
            suggestedImprovements: response.response.suggestedImprovements
          }
        };
        setConversation(prev => [...prev, assistantMessage]);
      }
    });
  };

  if (!sessionStarted) {
    return (
      <div className="flex items-center justify-center h-full">
        <Card className="w-full max-w-lg">
          <CardHeader>
            <CardTitle>AI Interview Simulator</CardTitle>
            <CardDescription>Enter a job description to start your mock interview.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              placeholder="Paste the job description here..."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="min-h-[150px]"
            />
            <Button onClick={handleStartSession} disabled={!jobDescription} className="w-full">
              Start Interview Session
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <Card className="h-[calc(100vh-10rem)] flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between border-b">
        <div>
          <CardTitle>Interview Simulator</CardTitle>
          <CardDescription>Role: {jobDescription}</CardDescription>
        </div>
        <Button variant="outline" onClick={() => setSessionStarted(false)}>End Session</Button>
      </CardHeader>
      <CardContent className="flex-1 p-0 overflow-hidden">
        <ScrollArea className="h-full" ref={scrollAreaRef}>
          <div className="p-6 space-y-6">
            {conversation.map((msg, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-4',
                  msg.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {msg.role === 'assistant' && (
                  <Avatar>
                    <AvatarFallback><Bot /></AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-xl p-4 rounded-lg shadow-sm',
                    msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'
                  )}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                   {msg.feedback && (
                    <Card className="mt-3 bg-background">
                      <CardHeader className="p-3">
                        <CardTitle className="text-sm">Feedback</CardTitle>
                      </CardHeader>
                      <CardContent className="p-3 pt-0 text-sm space-y-2">
                        <p><strong>Score:</strong> {msg.feedback.score}/100</p>
                        <p><strong>Suggestions:</strong> {msg.feedback.suggestedImprovements}</p>
                      </CardContent>
                    </Card>
                  )}
                </div>
                {msg.role === 'user' && (
                   <Avatar>
                    <AvatarImage src={userAvatar?.imageUrl} />
                    <AvatarFallback><User /></AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
             {isPending && (
                <div className="flex items-start gap-4 justify-start">
                    <Avatar>
                        <AvatarFallback><Bot /></AvatarFallback>
                    </Avatar>
                    <div className="max-w-xl p-4 rounded-lg shadow-sm bg-muted flex items-center space-x-2">
                        <Loader2 className="h-5 w-5 animate-spin" />
                        <span>Thinking...</span>
                    </div>
                </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      <div className="p-4 border-t bg-card">
        <div className="relative">
          <Input
            placeholder="Type your response..."
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !isPending && handleSendMessage()}
            disabled={isPending}
            className="pr-12"
          />
          <Button
            size="icon"
            className="absolute top-1/2 right-1.5 -translate-y-1/2 h-7 w-7"
            onClick={handleSendMessage}
            disabled={isPending || !userInput}
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
