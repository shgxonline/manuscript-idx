'use server';

/**
 * @fileOverview AI-powered book cover refinement flow.
 *
 * This flow allows users to refine an existing book cover design by adding keywords to the prompt.
 * It takes the original cover description, style, and additional keywords as input, and generates a refined cover image.
 *
 * - refineBookCover - The function to initiate the book cover refinement process.
 * - RefineBookCoverInput - The input type for the refineBookCover function.
 * - RefineBookCoverOutput - The return type for the refineBookCover function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import wav from 'wav';

const RefineBookCoverInputSchema = z.object({
  coverDescription: z
    .string()
    .describe('A detailed description of the book cover.'),
  style: z.string().describe('The desired style/genre for the book cover.'),
  keywords: z
    .string()
    .describe(
      'Additional keywords to fine-tune the AI output for specific elements like colors or motifs.'
    ),
});
export type RefineBookCoverInput = z.infer<typeof RefineBookCoverInputSchema>;

const RefineBookCoverOutputSchema = z.object({
  coverImage: z
    .string()
    .describe(
      'The refined book cover image as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Ensure correct escaping
    ),
});
export type RefineBookCoverOutput = z.infer<typeof RefineBookCoverOutputSchema>;

export async function refineBookCover(
  input: RefineBookCoverInput
): Promise<RefineBookCoverOutput> {
  return refineBookCoverFlow(input);
}

const refineBookCoverPrompt = ai.definePrompt({
  name: 'refineBookCoverPrompt',
  input: {schema: RefineBookCoverInputSchema},
  output: {schema: RefineBookCoverOutputSchema},
  prompt: `Generate a book cover based on the following description, style, and keywords. Return the generated image as a data URI.

Description: {{{coverDescription}}}
Style: {{{style}}}
Keywords: {{{keywords}}}

Ensure the image is high quality and suitable for print.
`, // Added description to ensure the format of the image generated.
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const refineBookCoverFlow = ai.defineFlow(
  {
    name: 'refineBookCoverFlow',
    inputSchema: RefineBookCoverInputSchema,
    outputSchema: RefineBookCoverOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      prompt: {
        text: refineBookCoverPrompt,
        input,
      },
      model: 'googleai/imagen-4.0-fast-generate-001',
    });

    if (!media) {
      throw new Error('No cover image was generated.');
    }

    return {coverImage: media.url!};
  }
);
