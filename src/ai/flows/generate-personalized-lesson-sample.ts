'use server';
/**
 * @fileOverview A Genkit flow to generate a sample biblical lesson tip for a child.
 *
 * - generatePersonalizedLessonSample - A function that handles the generation of a personalized lesson tip.
 * - GeneratePersonalizedLessonSampleInput - The input type for the generatePersonalizedLessonSample function.
 * - GeneratePersonalizedLessonSampleOutput - The return type for the generatePersonalizedLessonSample function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedLessonSampleInputSchema = z.object({
  childAge: z.number().int().min(1).max(18).describe('The age of the child for whom the lesson tip is generated.'),
  topic: z.string().min(1).describe('The biblical topic for the lesson tip.'),
});
export type GeneratePersonalizedLessonSampleInput = z.infer<typeof GeneratePersonalizedLessonSampleInputSchema>;

const GeneratePersonalizedLessonSampleOutputSchema = z.object({
  lessonTip: z.string().describe('A personalized, engaging, and age-appropriate biblical lesson tip.'),
});
export type GeneratePersonalizedLessonSampleOutput = z.infer<typeof GeneratePersonalizedLessonSampleOutputSchema>;

export async function generatePersonalizedLessonSample(
  input: GeneratePersonalizedLessonSampleInput
): Promise<GeneratePersonalizedLessonSampleOutput> {
  return generatePersonalizedLessonSampleFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLessonTipPrompt',
  input: {schema: GeneratePersonalizedLessonSampleInputSchema},
  output: {schema: GeneratePersonalizedLessonSampleOutputSchema},
  prompt: `You are an expert in biblical education for children, known for creating engaging and practical lesson tips.

Generate a short, concise, and age-appropriate biblical lesson tip for a child who is {{childAge}} years old, focusing on the topic of "{{{topic}}}".

The tip should be easy for a parent or teacher to understand and implement, and should encourage interaction or a simple activity.

Example Output: {"lessonTip": "For a 5-year-old on 'Forgiveness': Read the story of Joseph and his brothers (Genesis 37-50). Discuss how Joseph forgave his brothers. A simple activity: Have the child draw a picture of someone they forgave or who forgave them."}`,
});

const generatePersonalizedLessonSampleFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedLessonSampleFlow',
    inputSchema: GeneratePersonalizedLessonSampleInputSchema,
    outputSchema: GeneratePersonalizedLessonSampleOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
