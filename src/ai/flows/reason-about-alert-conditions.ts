'use server';

/**
 * @fileOverview A flow that reasons about alert conditions based on KPI thresholds.
 *
 * - reasonAboutAlert - A function that takes KPI data and threshold breach information to determine if an alert is necessary.
 * - ReasonAboutAlertInput - The input type for the reasonAboutAlert function.
 * - ReasonAboutAlertOutput - The return type for the reasonAboutAlert function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReasonAboutAlertInputSchema = z.object({
  kpiName: z.string().describe('The name of the Key Performance Indicator.'),
  currentValue: z.number().describe('The current value of the KPI.'),
  threshold: z.number().describe('The threshold value for the KPI.'),
  thresholdBreachSeverity: z.string().describe('The severity of the threshold breach (e.g., low, medium, high).'),
  trend: z.string().describe('The recent trend of the KPI (e.g., increasing, decreasing, stable).'),
  contextualFactors: z.string().describe('Any contextual factors that might influence the need for an alert (e.g., recent system maintenance, market volatility).'),
});
export type ReasonAboutAlertInput = z.infer<typeof ReasonAboutAlertInputSchema>;

const ReasonAboutAlertOutputSchema = z.object({
  alertRecommended: z.boolean().describe('Whether or not an alert is recommended based on the provided information.'),
  reasoning: z.string().describe('The reasoning behind the alert recommendation.'),
});
export type ReasonAboutAlertOutput = z.infer<typeof ReasonAboutAlertOutputSchema>;

export async function reasonAboutAlert(input: ReasonAboutAlertInput): Promise<ReasonAboutAlertOutput> {
  return reasonAboutAlertFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reasonAboutAlertPrompt',
  input: {schema: ReasonAboutAlertInputSchema},
  output: {schema: ReasonAboutAlertOutputSchema},
  prompt: `You are an AI assistant helping operations managers determine when to send alerts based on KPI threshold breaches.

  Given the following information about a KPI, its current value, and whether it has breached a threshold, reason about whether an alert is truly necessary.
  Consider the severity of the breach, the recent trend of the KPI, and any contextual factors that might be relevant.

  KPI Name: {{{kpiName}}}
  Current Value: {{{currentValue}}}
  Threshold: {{{threshold}}}
  Threshold Breach Severity: {{{thresholdBreachSeverity}}}
  Trend: {{{trend}}}
  Contextual Factors: {{{contextualFactors}}}

  Based on this information, determine whether an alert is recommended. Explain your reasoning. Set the alertRecommended output field appropriately.

  Format your response as follows:
  alertRecommended: <true or false>
  reasoning: <your reasoning>
`,
});

const reasonAboutAlertFlow = ai.defineFlow(
  {
    name: 'reasonAboutAlertFlow',
    inputSchema: ReasonAboutAlertInputSchema,
    outputSchema: ReasonAboutAlertOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
