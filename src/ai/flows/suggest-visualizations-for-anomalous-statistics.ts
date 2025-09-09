// src/ai/flows/suggest-visualizations-for-anomalous-statistics.ts
'use server';

/**
 * @fileOverview This file defines a Genkit flow that suggests appropriate visualizations
 * for anomalous statistics detected in election data.
 *
 * - suggestVisualizations - A function that suggests visualizations based on anomalous data.
 * - SuggestVisualizationsInput - The input type for the suggestVisualizations function.
 * - SuggestVisualizationsOutput - The return type for the suggestVisualizations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestVisualizationsInputSchema = z.object({
  electionDataSummary: z
    .string()
    .describe(
      'A summary of the election data, including key statistics like voter turnout, demographics, and regional breakdowns.'
    ),
  anomalousDataPoints: z
    .string()
    .describe(
      'A description of the statistically anomalous data points detected in the election data.'
    ),
});
export type SuggestVisualizationsInput = z.infer<typeof SuggestVisualizationsInputSchema>;

const SuggestVisualizationsOutputSchema = z.object({
  suggestedVisualizations: z
    .array(z.string())
    .describe(
      'An array of suggested visualization types (e.g., histogram, scatter plot, map) to better understand the anomalous data.'
    ),
  rationale: z
    .string()
    .describe(
      'A brief explanation of why each visualization type is recommended for the given data anomalies.'
    ),
});
export type SuggestVisualizationsOutput = z.infer<typeof SuggestVisualizationsOutputSchema>;

export async function suggestVisualizations(input: SuggestVisualizationsInput): Promise<SuggestVisualizationsOutput> {
  return suggestVisualizationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestVisualizationsPrompt',
  input: {schema: SuggestVisualizationsInputSchema},
  output: {schema: SuggestVisualizationsOutputSchema},
  prompt: `You are an expert data visualization specialist helping to analyze election data.

  Based on the summary of the election data and the description of anomalous data points,
  suggest appropriate visualization types to better understand the anomalies.

  Election Data Summary: {{{electionDataSummary}}}
  Anomalous Data Points: {{{anomalousDataPoints}}}

  Specifically:
  - Recommend visualization types (e.g., histogram, scatter plot, map).
  - Explain why each visualization is suitable for understanding the anomalies.
  - Provide the response in JSON format.

  Ensure the suggestedVisualizations field contains an array of strings, where each string is a suggested visualization type.
  The rationale field should explain the reasoning behind each suggestion.
  `,
});

const suggestVisualizationsFlow = ai.defineFlow(
  {
    name: 'suggestVisualizationsFlow',
    inputSchema: SuggestVisualizationsInputSchema,
    outputSchema: SuggestVisualizationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
