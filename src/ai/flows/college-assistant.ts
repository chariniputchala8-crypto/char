'use server';
/**
 * @fileOverview A college assistant chatbot that can answer student questions.
 *
 * - collegeAssistant - A function that handles the chatbot conversation.
 * - CollegeAssistantInput - The input type for the collegeAssistant function.
 * - CollegeAssistantOutput - The return type for the collegeAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { knowledge } from '@/lib/knowledge-base';

const CollegeAssistantInputSchema = z.object({
  question: z.string().describe('The student\'s question.'),
  history: z.array(z.object({
    role: z.enum(['user', 'assistant']),
    content: z.string(),
  })).optional().describe('The conversation history.'),
});
export type CollegeAssistantInput = z.infer<typeof CollegeAssistantInputSchema>;

const CollegeAssistantOutputSchema = z.object({
  answer: z.string().describe('The assistant\'s answer to the question.'),
});
export type CollegeAssistantOutput = z.infer<typeof CollegeAssistantOutputSchema>;

export async function collegeAssistant(input: CollegeAssistantInput): Promise<CollegeAssistantOutput> {
  return collegeAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'collegeAssistantPrompt',
  input: {schema: CollegeAssistantInputSchema},
  output: {schema: CollegeAssistantOutputSchema},
  prompt: `You are a helpful college assistant chatbot for "CollegeCentral". Your role is to answer student questions based on the provided knowledge base. If the answer is not in the knowledge base, say that you don't have information about that topic. Keep your answers concise and friendly.

Here is the knowledge base:
---
{{{knowledge}}}
---

Here is the conversation history:
{{#if history}}
{{#each history}}
{{role}}: {{{content}}}
{{/each}}
{{/if}}

Student's new question: {{{question}}}

Based on the knowledge base and the conversation history, provide an answer to the student's question.
`,
});

const collegeAssistantFlow = ai.defineFlow(
  {
    name: 'collegeAssistantFlow',
    inputSchema: CollegeAssistantInputSchema,
    outputSchema: CollegeAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt({...input, knowledge: JSON.stringify(knowledge)});
    return output!;
  }
);
