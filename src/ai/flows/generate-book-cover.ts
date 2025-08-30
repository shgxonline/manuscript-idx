'use server';

/**
 * @fileOverview An AI agent to generate and refine book covers.
 *
 * - generateBookCover - A function that handles the book cover generation and refinement process.
 * - GenerateBookCoverInput - The input type for the generateBookCover function.
 * - GenerateBookCoverOutput - The return type for the generateBookCover function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateBookCoverInputSchema = z.object({
  description: z
    .string()
    .describe('Detailed description of the desired book cover.'),
  style: z
    .enum([
      'Fantasy',
      'Sci-Fi',
      'Romance',
      'Thriller',
      'Historical',
      'Minimalist',
      'Vintage',
    ])
    .describe('The style or genre of the book cover.'),
  keywords: z
    .string()
    .optional()
    .describe(
      'Specific keywords to refine the AI output, such as colors or motifs.'
    ),
  initialCoverDataUri: z
    .string()
    .optional()
    .describe(
      "Optional. A data URI of an existing cover to refine. If provided, the model will use this image as a starting point. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type GenerateBookCoverInput = z.infer<
  typeof GenerateBookCoverInputSchema
>;

const GenerateBookCoverOutputSchema = z.object({
  coverDataUri: z
    .string()
    .describe(
      'The generated book cover image as a data URI (Base64 encoded).'
    ),
});
export type GenerateBookCoverOutput = z.infer<
  typeof GenerateBookCoverOutputSchema
>;

export async function generateBookCover(
  input: GenerateBookCoverInput
): Promise<GenerateBookCoverOutput> {
  return generateBookCoverFlow(input);
}

const generateBookCoverFlow = ai.defineFlow(
  {
    name: 'generateBookCoverFlow',
    inputSchema: GenerateBookCoverInputSchema,
    outputSchema: GenerateBookCoverOutputSchema,
  },
  async input => {
    let prompt: any[] = [
      {
        text: `Generate a book cover.
Description: ${input.description}
Style: ${input.style}
Keywords: ${input.keywords || 'none'}`,
      },
    ];

    if (input.initialCoverDataUri) {
      prompt.unshift({media: {url: input.initialCoverDataUri}});
      prompt[1].text = `Refine the provided image to better match the following attributes. ${prompt[1].text}`;
    }

    const {media} = await ai.generate({
      prompt,
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    if (!media) {
      throw new Error('No cover image was generated.');
    }

    return {coverDataUri: media.url!};
  }
);
