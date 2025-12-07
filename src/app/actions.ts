
'use server';

import { analyzeResume, AnalyzeResumeOutput } from '@/ai/flows/resume-assistant';
import { interviewSimulator, InterviewSimulatorOutput } from '@/ai/flows/interview-simulator';
import { generateSkillRoadmap } from '@/ai/flows/skill-roadmap';
import { collegeAssistant, CollegeAssistantOutput } from '@/ai/flows/college-assistant';
import { z } from 'zod';

// For useActionState: Resume Analysis
const resumeSchema = z.object({
  resumeText: z.string().min(50, 'Resume text must be at least 50 characters.'),
  dreamJobDescription: z.string().optional(),
});
interface ResumeAnalysisState {
  message: 'success' | 'error' | '';
  analysis?: AnalyzeResumeOutput;
  error?: string;
}

export async function analyzeResumeAction(
  prevState: ResumeAnalysisState,
  formData: FormData
): Promise<ResumeAnalysisState> {
  const validatedFields = resumeSchema.safeParse({
    resumeText: formData.get('resumeText'),
    dreamJobDescription: formData.get('dreamJobDescription'),
  });

  if (!validatedFields.success) {
    return {
      message: 'error',
      error: validatedFields.error.issues.map((issue) => issue.message).join(', '),
    };
  }

  try {
    const analysis = await analyzeResume(validatedFields.data);
    return { message: 'success', analysis };
  } catch (error) {
    console.error(error);
    return { message: 'error', error: 'Failed to analyze resume due to a server error.' };
  }
}

// For standard server action: Interview Simulator
interface InterviewState {
    message: 'success' | 'error' | '';
    response?: InterviewSimulatorOutput;
    error?: string;
}

const interviewSchema = z.object({
    jobDescription: z.string().min(1, "Job description cannot be empty."),
    studentResponse: z.string().min(1, "Your response cannot be empty."),
    pastPerformance: z.string().optional(),
});

export async function interviewSimulatorAction(input: z.infer<typeof interviewSchema>): Promise<InterviewState> {
    const parsed = interviewSchema.safeParse(input);
    if (!parsed.success) {
        return { message: 'error', error: parsed.error.issues.map((i) => i.message).join(', ') };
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
  jobTitle?: string | null;
}

const roadmapSchema = z.object({
  dreamJob: z.string().min(2, { message: 'Please enter a valid job title.' }),
});

export async function generateSkillRoadmapAction(
  prevState: SkillRoadmapState,
  formData: FormData
): Promise<SkillRoadmapState> {
  const dreamJob = formData.get('dreamJob');
  const parsed = roadmapSchema.safeParse({ dreamJob });

  if (!parsed.success) {
    return {
      ...prevState,
      message: 'error',
      error: parsed.error.issues.map((i) => i.message).join(', '),
      roadmap: null,
    };
  }

  try {
    const result = await generateSkillRoadmap({ dreamJob: parsed.data.dreamJob });
    return { message: 'success', roadmap: result.roadmap, error: null, jobTitle: parsed.data.dreamJob };
  } catch (error) {
    console.error(error);
    return { ...prevState, message: 'error', error: 'Failed to generate roadmap.', roadmap: null };
  }
}

// For standard server action: College Assistant Chatbot
interface ChatbotState {
    message: 'success' | 'error';
    response?: CollegeAssistantOutput;
    error?: string;
}

const chatbotSchema = z.object({
    question: z.string().min(1, "Question cannot be empty."),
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
