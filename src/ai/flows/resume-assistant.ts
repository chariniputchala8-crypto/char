// src/ai/flows/resume-assistant.ts
'use server';
/**
 * @fileOverview A resume assistant AI agent that scores a resume and provides feedback.
 *
 * - analyzeResume - A function that handles the resume analysis process.
 * - AnalyzeResumeInput - The input type for the analyzeResume function.
 * - AnalyzeResumeOutput - The return type for the analyzeResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeResumeInputSchema = z.object({
  resumeText: z.string().describe('The text content of the resume to be analyzed.'),
  dreamJobDescription: z
    .string()
    .optional()
    .describe(
      'An optional description of the dream job the user is targeting. If provided, the analysis will be tailored to this job description.'
    ),
});
export type AnalyzeResumeInput = z.infer<typeof AnalyzeResumeInputSchema>;

const AnalyzeResumeOutputSchema = z.object({
  score: z.number().describe('An overall score for the resume (out of 100).'),
  suggestions: z.array(z.string()).describe('Specific suggestions for improving the resume.'),
  reasoning: z.string().describe('Detailed reasoning for the score and suggestions.'),
});
export type AnalyzeResumeOutput = z.infer<typeof AnalyzeResumeOutputSchema>;

export async function analyzeResume(input: AnalyzeResumeInput): Promise<AnalyzeResumeOutput> {
  return analyzeResumeFlow(input);
}

const analyzeResumePrompt = ai.definePrompt({
  name: 'analyzeResumePrompt',
  input: {schema: AnalyzeResumeInputSchema},
  output: {schema: AnalyzeResumeOutputSchema},
  prompt: `You are a resume expert specializing in helping students improve their resumes to increase their chances of landing an interview.

You will analyze the resume and provide a score (out of 100) along with specific suggestions for improvement. You will also provide detailed reasoning for the score and suggestions.

Resume:
{{resumeText}}

{{#if dreamJobDescription}}
Dream Job Description:
{{dreamJobDescription}}
{{\/if}}

Now provide the resume analysis, score, suggestions, and reasoning.
`,
});

const analyzeResumeFlow = ai.defineFlow(
  {
    name: 'analyzeResumeFlow',
    inputSchema: AnalyzeResumeInputSchema,
    outputSchema: AnalyzeResumeOutputSchema,
  },
  async input => {
    const {output} = await analyzeResumePrompt(input);
    return output!;
  }
);
