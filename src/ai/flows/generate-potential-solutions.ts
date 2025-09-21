'use server';

/**
 * @fileOverview Generates potential solutions and finds related work for a given problem.
 *
 * - generatePotentialSolutions - A function that generates potential solutions and finds related work.
 * - GeneratePotentialSolutionsInput - The input type for the generatePotentialSolutions function.
 * - GeneratePotentialSolutionsOutput - The return type for the generatePotentialSolutions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePotentialSolutionsInputSchema = z.object({
  problemDescription: z
    .string()
    .describe('The description of the problem to solve.'),
  ideaDescription: z
    .string()
    .describe('The overall idea description to provide context.'),
});
export type GeneratePotentialSolutionsInput = z.infer<
  typeof GeneratePotentialSolutionsInputSchema
>;

const RelatedWorkSchema = z.object({
  title: z.string().describe('The title of the patent or publication.'),
  url: z.string().url().describe('The URL to the patent or publication.'),
  summary: z.string().describe('A brief summary of the patent or publication.'),
  type: z.enum(['patent', 'publication']).describe('The type of related work.'),
});

const GeneratePotentialSolutionsOutputSchema = z.object({
  solutions: z
    .array(z.string())
    .describe('An array of potential solutions to the problem.'),
  relatedWork: z
    .array(RelatedWorkSchema)
    .describe(
      'An array of related patents or scholarly publications. If none are found, return an empty array.'
    ),
});
export type GeneratePotentialSolutionsOutput = z.infer<
  typeof GeneratePotentialSolutionsOutputSchema
>;

export async function generatePotentialSolutions(
  input: GeneratePotentialSolutionsInput
): Promise<GeneratePotentialSolutionsOutput> {
  return generatePotentialSolutionsFlow(input);
}

const searchPatents = ai.defineTool({
    name: 'searchPatents',
    description: 'Searches for patents related to the problem.',
    inputSchema: z.object({ query: z.string() }),
    outputSchema: z.array(z.object({
        title: z.string(),
        url: z.string().url(),
        summary: z.string(),
    })),
}, async (input) => {
    console.log(`Searching patents for: ${input.query}`);
    // In a real implementation, this would call a patent search API.
    return [
        { title: `Patent for ${input.query}`, url: `https://patents.google.com/?q=${encodeURIComponent(input.query)}`, summary: `This is a mock patent summary about ${input.query}. It describes a novel method for addressing the core challenge by using advanced materials and a unique manufacturing process.` },
    ];
});

const searchScholar = ai.defineTool({
    name: 'searchScholar',
    description: 'Searches for scholarly articles related to the problem.',
    inputSchema: z.object({ query: z.string() }),
    outputSchema: z.array(z.object({
        title: z.string(),
        url: z.string().url(),
        summary: z.string(),
    })),
}, async (input) => {
    console.log(`Searching scholar for: ${input.query}`);
    // In a real implementation, this would call Google Scholar or another academic search API.
    return [
        { title: `Academic Paper on ${input.query}`, url: `https://scholar.google.com/scholar?q=${encodeURIComponent(input.query)}`, summary: `This is a mock scholar article summary about ${input.query}. It presents a study on the feasibility and impact of such solutions, with empirical data to support its conclusions.` },
    ];
});


const prompt = ai.definePrompt({
  name: 'generatePotentialSolutionsPrompt',
  input: {schema: GeneratePotentialSolutionsInputSchema},
  output: {schema: GeneratePotentialSolutionsOutputSchema},
  tools: [searchPatents, searchScholar],
  prompt: `You are an expert innovation consultant.

  Given the following problem description related to a patent idea:

  Idea Description: {{{ideaDescription}}}
  Problem: {{{problemDescription}}}

  1.  Generate a list of 3-5 potential solutions to the problem.
  2.  Use the provided tools to search for existing patents and scholarly articles related to the problem description.
  3.  If you find relevant work, populate the 'relatedWork' array. For each item, identify if it is a 'patent' or a 'publication'. If you find no relevant work, return an empty array for 'relatedWork'.
  
  Format your response as a single JSON object.
  `,
});

const generatePotentialSolutionsFlow = ai.defineFlow(
  {
    name: 'generatePotentialSolutionsFlow',
    inputSchema: GeneratePotentialSolutionsInputSchema,
    outputSchema: GeneratePotentialSolutionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
