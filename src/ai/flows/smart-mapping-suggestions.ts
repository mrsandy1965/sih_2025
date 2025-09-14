// SmartMappingSuggestions.ts
'use server';

/**
 * @fileOverview Provides smart mapping suggestions between terminologies using AI.
 *
 * - suggestMapping - A function that suggests potential mappings between NAMASTE, TM2, and Biomedicine terminologies.
 * - SuggestMappingInput - The input type for the suggestMapping function.
 * - SuggestMappingOutput - The return type for the suggestMapping function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMappingInputSchema = z.object({
  sourceTerminology: z.string().describe('The source terminology (e.g., NAMASTE).'),
  sourceCode: z.string().describe('The source code from the source terminology.'),
  targetTerminology: z.string().describe('The target terminology to map to (e.g., ICD-11 TM2).'),
});

export type SuggestMappingInput = z.infer<typeof SuggestMappingInputSchema>;

const SuggestMappingOutputSchema = z.object({
  suggestedMappings: z.array(
    z.object({
      targetCode: z.string().describe('The suggested target code in the target terminology.'),
      confidence: z.number().describe('A confidence score (0-1) for the suggested mapping.'),
      rationale: z.string().describe('The rationale for the suggested mapping.'),
    })
  ).describe('An array of suggested mappings.'),
});

export type SuggestMappingOutput = z.infer<typeof SuggestMappingOutputSchema>;

export async function suggestMapping(input: SuggestMappingInput): Promise<SuggestMappingOutput> {
  return suggestMappingFlow(input);
}

const suggestMappingPrompt = ai.definePrompt({
  name: 'suggestMappingPrompt',
  input: {schema: SuggestMappingInputSchema},
  output: {schema: SuggestMappingOutputSchema},
  prompt: `You are an expert in medical terminologies, including NAMASTE, ICD-11 TM2, and Biomedicine.

  Given a source terminology, source code, and a target terminology, suggest potential mappings between the source code and the target terminology.

  Source Terminology: {{{sourceTerminology}}}
  Source Code: {{{sourceCode}}}
  Target Terminology: {{{targetTerminology}}}

  Provide an array of suggested mappings, including the target code, a confidence score (0-1) for the mapping, and a rationale for the suggestion.
  Be sure to include the confidence score and rationale.`, 
});

const suggestMappingFlow = ai.defineFlow(
  {
    name: 'suggestMappingFlow',
    inputSchema: SuggestMappingInputSchema,
    outputSchema: SuggestMappingOutputSchema,
  },
  async input => {
    const {output} = await suggestMappingPrompt(input);
    return output!;
  }
);
