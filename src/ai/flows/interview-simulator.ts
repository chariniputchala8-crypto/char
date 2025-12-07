'use server';
/**
 * @fileOverview An AI Interview Simulator for students.
 *
 * - interviewSimulator - A function that simulates an interview and provides feedback.
 * - InterviewSimulatorInput - The input type for the interviewSimulator function.
 * - InterviewSimulatorOutput - The return type for the interviewSimulator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const InterviewSimulatorInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The description of the job the student is interviewing for.'),
  studentResponse: z.string().describe('The student\'s response to the interview question.'),
  pastPerformance: z
    .string()
    .optional()
    .describe('A summary of the student\'s past performance in previous interview questions during this session.'),
});
export type InterviewSimulatorInput = z.infer<typeof InterviewSimulatorInputSchema>;

const InterviewSimulatorOutputSchema = z.object({
  feedback: z.string().describe('Constructive feedback on the student\'s response. This will be the next message in the chat.'),
  score: z.number().min(0).max(100).describe('A score from 0-100 representing the quality of the student\'s response.'),
  suggestedImprovements: z.string().describe('Specific, actionable suggestions for improving the student\'s response.'),
});
export type InterviewSimulatorOutput = z.infer<typeof InterviewSimulatorOutputSchema>;

export async function interviewSimulator(input: InterviewSimulatorInput): Promise<InterviewSimulatorOutput> {
  return interviewSimulatorFlow(input);
}

const interviewSimulatorPrompt = ai.definePrompt({
  name: 'interviewSimulatorPrompt',
  input: {schema: InterviewSimulatorInputSchema},
  output: {schema: InterviewSimulatorOutputSchema},
  prompt: `You are an AI interview coach conducting a mock interview. Your task is to provide feedback on a student's response to an interview question.

**Job Description:**
{{{jobDescription}}}

**Student's Response to the question:**
"{{{studentResponse}}}"

{{#if pastPerformance}}
**Summary of Student's Previous Answers in this Session:**
{{{pastPerformance}}}
Take this past performance into account to identify recurring weaknesses or areas of improvement.
{{/if}}

**Your Task:**
1.  **Provide Feedback:** Write a constructive, conversational feedback message that you will say back to the student. Start by acknowledging their response, then critique it based on clarity, relevance to the job, and structure (like the STAR method).
2.  **Assign a Score:** Give a score from 0 to 100 for the response.
3.  **Suggest Improvements:** Offer 1-2 specific, actionable bullet points on how they could improve their answer next time.

Your entire output must be in the specified JSON format.
`,
});

const interviewSimulatorFlow = ai.defineFlow(
  {
    name: 'interviewSimulatorFlow',
    inputSchema: InterviewSimulatorInputSchema,
    outputSchema: InterviewSimulatorOutputSchema,
  },
  async input => {
    const {output} = await interviewSimulatorPrompt(input);
    return output!;
  }
);
