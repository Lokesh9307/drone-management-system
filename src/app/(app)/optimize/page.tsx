'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { optimizeFlightPath } from '@/ai/flows/optimize-flight-path';
import type { OptimizeFlightPathOutput } from '@/ai/flows/optimize-flight-path';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Bot, Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  surveyArea: z.string().min(10, { message: 'Please describe the survey area in more detail.' }),
  overlapPercentage: z.number().min(0).max(100),
  altitude: z.number().min(10, { message: 'Altitude must be at least 10m.' }).max(200, { message: 'Altitude must not exceed 200m.' }),
  coveragePattern: z.enum(['Crosshatch', 'Perimeter']),
  dataCollectionParameters: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function OptimizePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<OptimizeFlightPathOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      surveyArea: '',
      overlapPercentage: 50,
      altitude: 100,
      coveragePattern: 'Crosshatch',
      dataCollectionParameters: 'Standard RGB sensor, 1-second interval.',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setResult(null);
    try {
      const output = await optimizeFlightPath(values);
      setResult(output);
      toast({
        title: "Optimization Successful",
        description: "A new flight path has been generated.",
      });
    } catch (error) {
      console.error("Optimization failed:", error);
      toast({
        variant: "destructive",
        title: "Optimization Failed",
        description: "Could not generate flight path. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Bot className="size-8 text-primary" />
        <h1 className="font-headline text-3xl font-bold tracking-tight">AI Flight Path Optimizer</h1>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Mission Parameters</CardTitle>
            <CardDescription>Define the survey requirements to generate an optimal flight path.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="surveyArea"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Survey Area</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., A 500x500 meter square field located at 40.7128° N, 74.0060° W, with a few trees in the northern corner." {...field} rows={4} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="overlapPercentage"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Overlap Percentage: {field.value}%</FormLabel>
                      <FormControl>
                        <Slider
                          min={0}
                          max={100}
                          step={1}
                          value={[field.value]}
                          onValueChange={(vals) => field.onChange(vals[0])}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="altitude"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Altitude (meters)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="100" {...field} onChange={e => field.onChange(parseInt(e.target.value, 10) || 0)} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="coveragePattern"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Coverage Pattern</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a pattern" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Crosshatch">Crosshatch</SelectItem>
                          <SelectItem value="Perimeter">Perimeter</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Wand2 className="mr-2 h-4 w-4" />
                  )}
                  Optimize Flight Path
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
        <div className="space-y-8">
          {isLoading && (
            <Card className="flex flex-col items-center justify-center p-8 text-center animate-pulse">
                <Bot className="size-12 text-muted-foreground mb-4" />
                <CardTitle>Optimizing...</CardTitle>
                <CardDescription>The AI is analyzing your parameters to create the most efficient flight path. Please wait.</CardDescription>
            </Card>
          )}
          {result ? (
            <Card>
              <CardHeader>
                <CardTitle>Optimization Complete</CardTitle>
                <CardDescription>Review the generated flight path and statistics.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                    <Card>
                        <CardHeader className='pb-2'><CardTitle className='text-base'>Est. Flight Time</CardTitle></CardHeader>
                        <CardContent><p className="text-2xl font-bold">{result.estimatedFlightTime} min</p></CardContent>
                    </Card>
                    <Card>
                        <CardHeader className='pb-2'><CardTitle className='text-base'>Est. Coverage</CardTitle></CardHeader>
                        <CardContent><p className="text-2xl font-bold">{result.estimatedCoverage.toLocaleString()} m²</p></CardContent>
                    </Card>
                </div>
                <div>
                  <h4 className="font-semibold mb-2">Flight Path (GeoJSON)</h4>
                  <pre className="bg-muted p-4 rounded-md text-xs overflow-x-auto">
                    <code>{result.flightPath}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          ) : !isLoading && (
             <Card className="flex flex-col items-center justify-center p-8 text-center border-dashed">
                <Wand2 className="size-12 text-muted-foreground mb-4" />
                <CardTitle>Ready to Optimize</CardTitle>
                <CardDescription>Fill out the mission parameters and let our AI generate the perfect flight plan for you.</CardDescription>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
