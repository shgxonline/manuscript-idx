'use server';

/**
 * @fileOverview An AI agent to generate book covers based on user input.
 *
 * - generateBookCover - A function that handles the book cover generation process.
 * - GenerateBookCoverInput - The input type for the generateBookCover function.
 * - GenerateBookCoverOutput - The return type for the generateBookCover function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {googleAI} from '@genkit-ai/googleai';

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
    .describe(
      'Specific keywords to refine the AI output, such as colors or motifs.'
    ),
});
export type GenerateBookCoverInput = z.infer<typeof GenerateBookCoverInputSchema>;

const GenerateBookCoverOutputSchema = z.object({
  coverDataUri: z
    .string()
    .describe(
      'The generated book cover image as a data URI (Base64 encoded).' // Corrected description
    ),
});
export type GenerateBookCoverOutput = z.infer<typeof GenerateBookCoverOutputSchema>;

export async function generateBookCover(
  input: GenerateBookCoverInput
): Promise<GenerateBookCoverOutput> {
  return generateBookCoverFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateBookCoverPrompt',
  input: {schema: GenerateBookCoverInputSchema},
  output: {schema: GenerateBookCoverOutputSchema},
  prompt: `You are a book cover designer. Based on the description, style, and keywords provided, generate a book cover design.

Description: {{{description}}}
Style: {{{style}}}
Keywords: {{{keywords}}}

Ensure the generated image aligns with the specified style and incorporates the given keywords to create a visually appealing and relevant book cover. Return the image as a data URI.

{{#if keywords}}
  Incorporate the following keywords: {{{keywords}}}
{{/if}}
`,
});

const generateBookCoverFlow = ai.defineFlow(
  {
    name: 'generateBookCoverFlow',
    inputSchema: GenerateBookCoverInputSchema,
    outputSchema: GenerateBookCoverOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: `Generate a book cover with the following description: ${input.description}, style: ${input.style}, and keywords: ${input.keywords}.`,      model: 'googleai/imagen-4.0-fast-generate-001',
    });
    return {coverDataUri: media.url!};
  }
);
