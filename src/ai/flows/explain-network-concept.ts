'use server';

/**
 * @fileOverview An AI agent that explains networking concepts.
 *
 * - explainNetworkConcept - A function that explains a network concept.
 * - ExplainNetworkConceptInput - The input type for the explainNetworkConcept function.
 * - ExplainNetworkConceptOutput - The return type for the explainNetworkConcept function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainNetworkConceptInputSchema = z.object({
  concept: z.string().describe('The networking concept to explain (e.g., subnetting, CIDR).'),
});
export type ExplainNetworkConceptInput = z.infer<typeof ExplainNetworkConceptInputSchema>;

const ExplainNetworkConceptOutputSchema = z.object({
  explanation: z.string().describe('A clear, concise explanation of the networking concept with relevant examples.'),
});
export type ExplainNetworkConceptOutput = z.infer<typeof ExplainNetworkConceptOutputSchema>;

export async function explainNetworkConcept(input: ExplainNetworkConceptInput): Promise<ExplainNetworkConceptOutput> {
  return explainNetworkConceptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'explainNetworkConceptPrompt',
  input: {schema: ExplainNetworkConceptInputSchema},
  output: {schema: ExplainNetworkConceptOutputSchema},
  prompt: `You are a networking tutor for TJKT vocational students. Explain the following networking concept clearly and concisely, providing relevant examples to aid understanding.\n\nConcept: {{{concept}}}`,
});

const explainNetworkConceptFlow = ai.defineFlow(
  {
    name: 'explainNetworkConceptFlow',
    inputSchema: ExplainNetworkConceptInputSchema,
    outputSchema: ExplainNetworkConceptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
