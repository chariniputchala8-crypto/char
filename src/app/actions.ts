
'use server';

import { analyzeResume, AnalyzeResumeOutput } from '@/ai/flows/resume-assistant';
import { interviewSimulator, InterviewSimulatorOutput } from '@/ai/flows/interview-simulator';
import { generateSkillRoadmap } from '@/ai/flows/skill-roadmap';
import { collegeAssistant, CollegeAssistantOutput } from '@/ai/flows/college-assistant';
import { z } from 'zod';

// For useActionState: Resume Analysis
interface ResumeAnalysisState {
  message: 'success' | 'error' | '';
  analysis?: AnalyzeResumeOutput;
  error?: string;
}

export async function analyzeResumeAction(
  prevState: ResumeAnalysisState,
  formData: FormData
): Promise<ResumeAnalysisState> {
  const resumeText = formData.get('resumeText') as string;
  const dreamJobDescription = formData.get('dreamJobDescription') as string;

  if (!resumeText || resumeText.trim().length < 50) {
    return { message: 'error', error: 'Resume text must be at least 50 characters.' };
  }

  try {
    const analysis = await analyzeResume({ resumeText, dreamJobDescription });
    return { message: 'success', analysis };
  } catch (error) {
    console.error(error);
    return { message: 'error', error: 'Failed to analyze resume due to a server error.' };
  }
}

// For standard server action: Interview Simulator
interface InterviewState {
    message: 'success' | 'error';
    response?: InterviewSimulatorOutput;
    error?: string;
}

const interviewSchema = z.object({
    jobDescription: z.string(),
    studentResponse: z.string(),
    pastPerformance: z.string().optional(),
});

export async function interviewSimulatorAction(input: z.infer<typeof interviewSchema>): Promise<InterviewState> {
    const parsed = interviewSchema.safeParse(input);
    if (!parsed.success) {
        return { message: 'error', error: 'Invalid input' };
    }

    try {
        const response = await interviewSimulator(parsed.data);
        return { message: 'success', response };
    } catch (error) {
        console.error(error);
        return { message: 'error', error: 'Failed to get interview feedback.' };
    }
}


// For useActionState: Skill Roadmap
interface SkillRoadmapState {
  message: 'success' | 'error' | '';
  roadmap?: string | null;
  error?: string | null;
}

const roadmapSchema = z.object({
  dreamJob: z.string().min(2, { message: 'Please enter a valid job title.' }),
});

export async function generateSkillRoadmapAction(
  prevState: SkillRoadmapState,
  formData: FormData
): Promise<SkillRoadmapState> {
  const parsed = roadmapSchema.safeParse({ dreamJob: formData.get('dreamJob') });

  if (!parsed.success) {
    return {
      message: 'error',
      error: parsed.error.issues.map((i) => i.message).join(', '),
      roadmap: null,
    };
  }

  try {
    const result = await generateSkillRoadmap({ dreamJob: parsed.data.dreamJob });
    return { message: 'success', roadmap: result.roadmap, error: null };
  } catch (error) {
    console.error(error);
    return { message: 'error', error: 'Failed to generate roadmap.', roadmap: null };
  }
}

// For standard server action: College Assistant Chatbot
interface ChatbotState {
    message: 'success' | 'error';
    response?: CollegeAssistantOutput;
    error?: string;
}

const chatbotSchema = z.object({
    question: z.string(),
    history: z.array(z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string(),
    })).optional(),
});

export async function collegeAssistantAction(input: z.infer<typeof chatbotSchema>): Promise<ChatbotState> {
    const parsed = chatbotSchema.safeParse(input);
    if (!parsed.success) {
        return { message: 'error', error: 'Invalid input' };
    }

    try {
        const response = await collegeAssistant(parsed.data);
        return { message: 'success', response };
    } catch (error) {
        console.error(error);
        return { message: 'error', error: 'Failed to get response from assistant.' };
    }
}
