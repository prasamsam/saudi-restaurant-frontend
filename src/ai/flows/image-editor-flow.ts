'use server';
/**
 * @fileOverview An AI agent for editing and refining images.
 *
 * - editImage - A function that handles the image editing process using instructions.
 * - EditImageInput - The input type for the editImage function.
 * - EditImageOutput - The return type for the editImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EditImageInputSchema = z.object({
  imageUri: z
    .string()
    .describe(
      "The source image to edit, as a data URI. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
  instruction: z
    .string()
    .describe(
      'Text instructions for the AI to perform on the image (e.g., "make it more warm", "change background to a luxury dining room").'
    ),
});
export type EditImageInput = z.infer<typeof EditImageInputSchema>;

const EditImageOutputSchema = z.object({
  editedImageUri: z
    .string()
    .describe('The edited image as a base64 encoded data URI.'),
});
export type EditImageOutput = z.infer<typeof EditImageOutputSchema>;

export async function editImage(input: EditImageInput): Promise<EditImageOutput> {
  return editImageFlow(input);
}

const editImageFlow = ai.defineFlow(
  {
    name: 'editImageFlow',
    inputSchema: EditImageInputSchema,
    outputSchema: EditImageOutputSchema,
  },
  async (input) => {
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.5-flash-image',
      prompt: [
        {media: {url: input.imageUri}},
        {text: `Perform the following edit on this image: ${input.instruction}. Maintain the core subject but apply the requested changes with a luxury, high-end aesthetic.`},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    if (!media) {
      throw new Error('Failed to generate an edited image.');
    }

    return {
      editedImageUri: media.url,
    };
  }
);
