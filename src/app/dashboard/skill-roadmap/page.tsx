
'use client';
import { useActionState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { generateSkillRoadmapAction } from '@/app/actions';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, Lightbulb, Loader2, Map, Sparkles, XCircle } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

const formSchema = z.object({
  dreamJob: z.string().min(2, { message: 'Please enter a valid job title.' }),
});

const initialState: {
  message: 'success' | 'error' | '';
  roadmap?: string | null;
  error?: string | null;
  jobTitle?: string | null;
} = {
  message: '',
  roadmap: null,
  error: null,
  jobTitle: null,
};

export default function SkillRoadmapPage() {
  const [state, formAction, isPending] = useActionState(generateSkillRoadmapAction, initialState);
  const resultRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { dreamJob: '' },
  });
  
  useEffect(() => {
    if (state.message === 'success' || state.message === 'error') {
      resultRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [state]);
  
  // Update form with previous job title if available
  useEffect(() => {
    if (state.jobTitle) {
      form.setValue('dreamJob', state.jobTitle);
    }
  }, [state.jobTitle, form]);


  return (
    <div className="space-y-8">
      <div className="text-center px-4">
        <h1 className="text-3xl font-bold font-headline tracking-tight">Personalized Skill Roadmap</h1>
        <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
          Enter your dream job, and our AI will generate a step-by-step learning path to help you get there.
        </p>
      </div>

      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="h-5 w-5 text-primary" />
            What is your Dream Job?
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form action={formAction} className="flex items-start gap-4">
              <FormField
                control={form.control}
                name="dreamJob"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input placeholder="e.g., Senior AI Engineer, Product Manager..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isPending}>
                {isPending ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  'Generate Roadmap'
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      <div className="max-w-4xl mx-auto" ref={resultRef}>
        {isPending && (
            <div className="flex flex-col items-center justify-center p-10 space-y-4 text-center">
                <Map className="h-12 w-12 animate-pulse text-primary" />
                <p className="text-muted-foreground font-semibold">Generating your personalized roadmap...</p>
                <p className="text-sm text-muted-foreground">This may take a moment. Please wait.</p>
            </div>
        )}

        {state?.error && !isPending && (
            <Alert variant="destructive">
                <XCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}

        {state?.roadmap && !isPending && (
            <Card className="shadow-xl animate-in fade-in-50 duration-500">
                <CardHeader>
                  <CardTitle className="text-2xl font-headline flex items-center gap-3">
                    <Sparkles className="h-6 w-6 text-accent" />
                    Your Roadmap to becoming a {state.jobTitle}
                  </CardTitle>
                </CardHeader>
                <CardContent className="prose dark:prose-invert max-w-none prose-headings:font-headline prose-h2:text-xl prose-h3:text-lg">
                    <ReactMarkdown
                      components={{
                        h1: ({node, ...props}) => <h2 {...props} />,
                        h2: ({node, ...props}) => <h3 {...props} />,
                        h3: ({node, ...props}) => <h4 {...props} />,
                        ul: ({node, ...props}) => <ul className="list-disc pl-5 space-y-2" {...props} />,
                        ol: ({node, ...props}) => <ol className="list-decimal pl-5 space-y-2" {...props} />,
                        p: ({node, ...props}) => <p className="leading-relaxed" {...props} />,
                        strong: ({node, ...props}) => <strong className="font-semibold" {...props} />,
                      }}
                    >
                      {state.roadmap}
                    </ReactMarkdown>
                </CardContent>
            </Card>
        )}
      </div>
    </div>
  );
}
