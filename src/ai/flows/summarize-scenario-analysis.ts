'use server';

/**
 * @fileOverview Summarizes scenario analysis results for production planners.
 *
 * - summarizeScenarioAnalysis - A function that summarizes the scenario analysis.
 * - SummarizeScenarioAnalysisInput - The input type for the summarizeScenarioAnalysis function.
 * - SummarizeScenarioAnalysisOutput - The return type for the summarizeScenarioAnalysis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeScenarioAnalysisInputSchema = z.object({
  analysisResults: z
    .string()
    .describe(
      'The detailed results from the scenario analysis, including TOPSIS, DEA, and Monte Carlo simulations.'
    ),
});

export type SummarizeScenarioAnalysisInput = z.infer<
  typeof SummarizeScenarioAnalysisInputSchema
>;

const SummarizeScenarioAnalysisOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the key findings and recommendations from the scenario analysis.'
    ),
});

export type SummarizeScenarioAnalysisOutput = z.infer<
  typeof SummarizeScenarioAnalysisOutputSchema
>;

export async function summarizeScenarioAnalysis(
  input: SummarizeScenarioAnalysisInput
): Promise<SummarizeScenarioAnalysisOutput> {
  return summarizeScenarioAnalysisFlow(input);
}

const summarizeScenarioAnalysisPrompt = ai.definePrompt({
  name: 'summarizeScenarioAnalysisPrompt',
  input: {schema: SummarizeScenarioAnalysisInputSchema},
  output: {schema: SummarizeScenarioAnalysisOutputSchema},
  prompt: `You are an expert production planning analyst.
  You are provided with the results of a scenario analysis, including TOPSIS, DEA, and Monte Carlo simulations.
  Your task is to summarize the key findings and recommendations in a concise and actionable manner for production planners.
  The summary should highlight the optimal production plan and the rationale behind it.

  Analysis Results: {{{analysisResults}}}`,
});

const summarizeScenarioAnalysisFlow = ai.defineFlow(
  {
    name: 'summarizeScenarioAnalysisFlow',
    inputSchema: SummarizeScenarioAnalysisInputSchema,
    outputSchema: SummarizeScenarioAnalysisOutputSchema,
  },
  async input => {
    const {output} = await summarizeScenarioAnalysisPrompt(input);
    return output!;
  }
);
