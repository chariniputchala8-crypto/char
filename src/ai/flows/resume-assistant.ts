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
  score: z.number().min(0).max(100).describe('An overall score for the resume (out of 100), representing its effectiveness and quality.'),
  suggestions: z.array(z.string()).describe('A list of specific, actionable suggestions for improving the resume.'),
  reasoning: z.string().describe('A detailed paragraph explaining the reasoning behind the score and the suggestions provided.'),
});
export type AnalyzeResumeOutput = z.infer<typeof AnalyzeResumeOutputSchema>;

export async function analyzeResume(input: AnalyzeResumeInput): Promise<AnalyzeResumeOutput> {
  return analyzeResumeFlow(input);
}

const analyzeResumePrompt = ai.definePrompt({
  name: 'analyzeResumePrompt',
  input: {schema: AnalyzeResumeInputSchema},
  output: {schema: AnalyzeResumeOutputSchema},
  prompt: `You are a resume expert and career coach specializing in helping students improve their resumes to maximize their chances of landing an interview.

**Your Task:**
Analyze the provided resume text. If a target job description is included, tailor your analysis to how well the resume aligns with that role.

1.  **Score:** Provide a holistic score from 0 to 100.
2.  **Reasoning:** Write a concise paragraph explaining the "why" behind your score. Mention strengths and key areas for improvement.
3.  **Suggestions:** Provide a list of 3-5 specific, actionable suggestions. Focus on clarity, impact, keywords, and formatting.

**Resume Text:**
---
{{resumeText}}
---

{{#if dreamJobDescription}}
**Target Job Description:**
---
{{dreamJobDescription}}
---
{{/if}}

Now, provide your analysis in the required JSON format.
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
