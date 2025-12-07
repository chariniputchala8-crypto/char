// Skill Roadmap
'use server';
/**
 * @fileOverview Generates a personalized skill roadmap based on the user's dream job.
 *
 * - generateSkillRoadmap - A function that generates the skill roadmap.
 * - SkillRoadmapInput - The input type for the generateSkillRoadmap function.
 * - SkillRoadmapOutput - The return type for the generateSkillRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SkillRoadmapInputSchema = z.object({
  dreamJob: z.string().describe('The user\'s dream job.'),
});
export type SkillRoadmapInput = z.infer<typeof SkillRoadmapInputSchema>;

const SkillRoadmapOutputSchema = z.object({
  roadmap: z.string().describe('A personalized skill roadmap for the user.'),
});
export type SkillRoadmapOutput = z.infer<typeof SkillRoadmapOutputSchema>;

export async function generateSkillRoadmap(input: SkillRoadmapInput): Promise<SkillRoadmapOutput> {
  return skillRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'skillRoadmapPrompt',
  input: {schema: SkillRoadmapInputSchema},
  output: {schema: SkillRoadmapOutputSchema},
  prompt: `You are a career coach. A student tells you their dream job. You generate a personalized skill roadmap for them, which include specific skills and technologies to learn.

Dream job: {{{dreamJob}}}`,
});

const skillRoadmapFlow = ai.defineFlow(
  {
    name: 'skillRoadmapFlow',
    inputSchema: SkillRoadmapInputSchema,
    outputSchema: SkillRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
