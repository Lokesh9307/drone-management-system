'use server';

/**
 * @fileOverview This file defines a Genkit flow for optimizing drone flight paths based on survey area,
 * overlap percentage, altitude, and desired coverage pattern.
 *
 * - optimizeFlightPath - A function that takes survey parameters and returns an optimized flight path.
 * - OptimizeFlightPathInput - The input type for the optimizeFlightPath function.
 * - OptimizeFlightPathOutput - The return type for the optimizeFlightPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizeFlightPathInputSchema = z.object({
  surveyArea: z
    .string()
    .describe(
      'The area to be surveyed, described as a GeoJSON polygon or a textual description.'
    ),
  overlapPercentage: z
    .number()
    .min(0)
    .max(100)
    .describe(
      'The desired overlap percentage between flight lines, between 0 and 100.'
    ),
  altitude: z.number().describe('The flight altitude in meters.'),
  coveragePattern: z
    .enum(['Crosshatch', 'Perimeter'])
    .describe('The desired coverage pattern for the survey.'),
  dataCollectionParameters: z
    .string()
    .optional()
    .describe(
      'Optional mission-specific data collection parameters (frequency, sensors to use)'
    ),
});

export type OptimizeFlightPathInput = z.infer<typeof OptimizeFlightPathInputSchema>;

const OptimizeFlightPathOutputSchema = z.object({
  flightPath: z
    .string()
    .describe(
      'An optimized flight path for the drone, represented as a GeoJSON LineString or MultiLineString.'
    ),
  estimatedFlightTime: z
    .number()
    .describe('The estimated flight time in minutes.'),
  estimatedCoverage: z
    .number()
    .describe('The estimated coverage area in square meters.'),
});

export type OptimizeFlightPathOutput = z.infer<typeof OptimizeFlightPathOutputSchema>;

export async function optimizeFlightPath(
  input: OptimizeFlightPathInput
): Promise<OptimizeFlightPathOutput> {
  return optimizeFlightPathFlow(input);
}

const optimizeFlightPathPrompt = ai.definePrompt({
  name: 'optimizeFlightPathPrompt',
  input: {schema: OptimizeFlightPathInputSchema},
  output: {schema: OptimizeFlightPathOutputSchema},
  prompt: `You are an expert drone flight path optimizer.

  Given the following survey parameters, generate an optimized flight path for the drone. The flight path should minimize flight time and maximize coverage.

  Survey Area: {{{surveyArea}}}
  Overlap Percentage: {{{overlapPercentage}}}%
  Altitude: {{{altitude}}} meters
  Coverage Pattern: {{{coveragePattern}}}
  Data Collection Parameters: {{{dataCollectionParameters}}}

  Ensure the flight path is represented as a GeoJSON LineString or MultiLineString.
  Provide the estimated flight time in minutes and the estimated coverage area in square meters.
  Consider factors such as drone speed, battery life, and sensor capabilities to provide accurate estimates.
  If the provided parameters are not optimal, inform the user and suggest alternative configurations.
  The output flight path MUST be a string.
  Make sure the estimatedFlightTime and estimatedCoverage are numbers.
  `,
});

const optimizeFlightPathFlow = ai.defineFlow(
  {
    name: 'optimizeFlightPathFlow',
    inputSchema: OptimizeFlightPathInputSchema,
    outputSchema: OptimizeFlightPathOutputSchema,
  },
  async input => {
    const {output} = await optimizeFlightPathPrompt(input);
    return output!;
  }
);
