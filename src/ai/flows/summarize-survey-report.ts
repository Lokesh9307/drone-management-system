'use server';

/**
 * @fileOverview A flow to summarize survey reports, extracting key insights and potential issues.
 *
 * - summarizeSurveyReport - A function that handles the summarization process.
 * - SummarizeSurveyReportInput - The input type for the summarizeSurveyReport function.
 * - SummarizeSurveyReportOutput - The return type for the summarizeSurveyReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSurveyReportInputSchema = z.object({
  reportData: z
    .string()
    .describe('The complete data of the survey report to be summarized.'),
});
export type SummarizeSurveyReportInput = z.infer<typeof SummarizeSurveyReportInputSchema>;

const SummarizeSurveyReportOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the survey report, highlighting key insights and potential issues.'
    ),
});
export type SummarizeSurveyReportOutput = z.infer<typeof SummarizeSurveyReportOutputSchema>;

export async function summarizeSurveyReport(input: SummarizeSurveyReportInput): Promise<SummarizeSurveyReportOutput> {
  return summarizeSurveyReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSurveyReportPrompt',
  input: {schema: SummarizeSurveyReportInputSchema},
  output: {schema: SummarizeSurveyReportOutputSchema},
  prompt: `You are an AI assistant helping to summarize drone survey reports for organization admins.
  Your goal is to provide a concise summary highlighting key insights and potential issues.
  Given the following survey report data, generate a summary that enables the admin to quickly assess the results and make informed decisions.

  Survey Report Data:
  {{reportData}}`,
});

const summarizeSurveyReportFlow = ai.defineFlow(
  {
    name: 'summarizeSurveyReportFlow',
    inputSchema: SummarizeSurveyReportInputSchema,
    outputSchema: SummarizeSurveyReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
