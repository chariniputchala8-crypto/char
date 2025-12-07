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
    .describe('The student\'s past performance in previous interview simulations.'),
});
export type InterviewSimulatorInput = z.infer<typeof InterviewSimulatorInputSchema>;

const InterviewSimulatorOutputSchema = z.object({
  feedback: z.string().describe('Feedback on the student\'s response.'),
  score: z.number().describe('A score representing the quality of the student\'s response.'),
  suggestedImprovements: z.string().describe('Suggestions for improving the student\'s response.'),
});
export type InterviewSimulatorOutput = z.infer<typeof InterviewSimulatorOutputSchema>;

export async function interviewSimulator(input: InterviewSimulatorInput): Promise<InterviewSimulatorOutput> {
  return interviewSimulatorFlow(input);
}

const interviewSimulatorPrompt = ai.definePrompt({
  name: 'interviewSimulatorPrompt',
  input: {schema: InterviewSimulatorInputSchema},
  output: {schema: InterviewSimulatorOutputSchema},
  prompt: `You are an AI interview coach. You will provide feedback to students on their responses to interview questions.

Job Description: {{{jobDescription}}}
Student Response: {{{studentResponse}}}

{{#if pastPerformance}}
Past Performance: {{{pastPerformance}}}
Based on the past performance, provide specific coaching to the student.
{{/if}}

Provide feedback on the student\'s response, a score representing the quality of the response, and suggestions for improving the response.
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
