'use server';
/**
 * @fileOverview An AI agent for generating creative culinary descriptions.
 *
 * - generateCulinaryDescription - A function that handles the culinary description generation process.
 * - CulinaryDescriptionGeneratorInput - The input type for the generateCulinaryDescription function.
 * - CulinaryDescriptionGeneratorOutput - The return type for the generateCulinaryDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CulinaryDescriptionGeneratorInputSchema = z.object({
  keywords: z
    .string()
    .describe(
      'A comma-separated list of keywords, ingredients, or themes for the culinary description.'
    ),
});
export type CulinaryDescriptionGeneratorInput = z.infer<
  typeof CulinaryDescriptionGeneratorInputSchema
>;

const CulinaryDescriptionGeneratorOutputSchema = z.object({
  description: z
    .string()
    .describe(
      'A creative and appealing culinary description for a luxury restaurant menu.'
    ),
});
export type CulinaryDescriptionGeneratorOutput = z.infer<
  typeof CulinaryDescriptionGeneratorOutputSchema
>;

export async function generateCulinaryDescription(
  input: CulinaryDescriptionGeneratorInput
): Promise<CulinaryDescriptionGeneratorOutput> {
  return culinaryDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'culinaryDescriptionGeneratorPrompt',
  input: {schema: CulinaryDescriptionGeneratorInputSchema},
  output: {schema: CulinaryDescriptionGeneratorOutputSchema},
  prompt: `You are an expert culinary writer and food critic for a world-class luxury restaurant.
Your task is to generate a creative, appealing, and sophisticated description for a new menu item or special, based on the provided keywords or ingredients.

The description should evoke a sense of luxury, fine dining, and Saudi Arabian elegance, suitable for a premium restaurant website like Majesty Bistro.
Focus on sensory details, unique preparation methods, and the story behind the dish, without being overly verbose.

Keywords/Ingredients: {{{keywords}}}`,
});

const culinaryDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'culinaryDescriptionGeneratorFlow',
    inputSchema: CulinaryDescriptionGeneratorInputSchema,
    outputSchema: CulinaryDescriptionGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
