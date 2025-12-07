
'use client';
import { useActionState, useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { analyzeResumeAction } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, Info, Loader2, UploadCloud, XCircle, FileText } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const initialState = {
  message: '',
  analysis: undefined,
  error: undefined,
};

export default function ResumePage() {
  const [state, formAction, isPending] = useActionState(analyzeResumeAction, initialState);
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [fileError, setFileError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileError('');
      // We only support text-based files. PDF parsing requires more setup.
      if (file.type.startsWith('text/') || file.name.endsWith('.md')) {
        setFileName(file.name);
        const reader = new FileReader();
        reader.onload = (e) => {
          const text = e.target?.result as string;
          setResumeText(text);
        };
        reader.onerror = () => {
          setFileError('Error reading file.');
          setFileName('');
          setResumeText('');
        }
        reader.readAsText(file);
      } else {
        setFileError(`Unsupported file type: "${file.type}". Please upload a .txt or .md file.`);
        setFileName(file.name);
        setResumeText('');
      }
    }
  };
  
  const handleLabelClick = () => {
    fileInputRef.current?.click();
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 items-start">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="font-headline text-2xl">AI Resume Assistant</CardTitle>
          <CardDescription>Upload or paste your resume to get instant feedback and a score.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="resume-file">Upload Resume</Label>
              <Input id="resume-file" type="file" className="hidden" onChange={handleFileChange} accept=".txt,.md" ref={fileInputRef} />
              <div onClick={handleLabelClick} className="flex items-center justify-center w-full h-32 px-4 text-sm text-center border-2 border-dashed rounded-lg cursor-pointer border-muted hover:border-primary transition-colors">
                <div className="space-y-1 text-center">
                  <UploadCloud className="w-8 h-8 mx-auto text-muted-foreground" />
                  <div>
                    <span className="font-semibold text-primary">Click to upload</span> or drag and drop
                  </div>
                  <p className="text-xs text-muted-foreground">{fileName || "TXT or MD files"}</p>
                </div>
              </div>
               {fileError && (
                <p className="text-sm text-destructive mt-2">{fileError}</p>
              )}
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or</span>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="resume-text">Paste Resume Text</Label>
              <Textarea
                id="resume-text"
                name="resumeText"
                placeholder="Paste your resume content here..."
                className="min-h-[250px] font-code text-sm"
                value={resumeText}
                onChange={(e) => {
                    setResumeText(e.target.value);
                    if (fileName) setFileName('');
                    if (fileError) setFileError('');
                }}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="dream-job">Target Job Description (Optional)</Label>
              <Textarea
                id="dream-job"
                name="dreamJobDescription"
                placeholder="Paste the job description you are targeting to get tailored feedback..."
                className="min-h-[100px] text-sm"
              />
            </div>

            <Button type="submit" className="w-full" disabled={isPending || !resumeText}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Analyzing...
                </>
              ) : 'Analyze My Resume'}
            </Button>
          </form>
        </CardContent>
      </Card>

      <div className="space-y-6 sticky top-24">
        <h2 className="text-xl font-semibold font-headline">Analysis Results</h2>
        {isPending && (
          <Card className="flex flex-col items-center justify-center p-10 space-y-4 border-dashed h-[500px]">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Our AI is reviewing your resume...</p>
            <Progress value={50} className="w-3/4 animate-pulse" />
          </Card>
        )}

        {!isPending && state?.message === 'error' && (
          <Alert variant="destructive">
            <XCircle className="h-4 w-4" />
            <AlertTitle>Analysis Failed</AlertTitle>
            <AlertDescription>{state.error || 'An unknown error occurred. Please try again.'}</AlertDescription>
          </Alert>
        )}

        {!isPending && state?.analysis && (
          <div className="space-y-6">
            <Card className="text-center shadow-md">
              <CardHeader>
                <CardTitle>Overall Score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="relative w-32 h-32 mx-auto">
                    <svg className="w-full h-full" viewBox="0 0 36 36">
                        <path className="text-muted/20" strokeWidth="3" fill="none" stroke="currentColor" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
                        <path className="text-primary transition-all duration-500" strokeWidth="3" fill="none" stroke="currentColor" strokeDasharray={`${state.analysis.score}, 100`} strokeLinecap="round" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"></path>
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-4xl font-bold">{state.analysis.score}</span>
                    </div>
                </div>
                <p className="text-muted-foreground text-sm px-4">{state.analysis.reasoning}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Improvement Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4">
                  {state.analysis.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <p className="text-sm">{suggestion}</p>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        )}
        
        {!isPending && !state?.analysis && state?.message !== 'error' && (
          <Card className="flex flex-col items-center justify-center p-10 space-y-4 border-dashed h-[500px]">
            <FileText className="h-12 w-12 text-muted-foreground" />
            <p className="text-muted-foreground text-center">Your resume analysis will appear here once you submit it.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
