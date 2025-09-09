"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { suggestVisualizations, type SuggestVisualizationsOutput } from "@/ai/flows/suggest-visualizations-for-anomalous-statistics";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, Lightbulb } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  electionDataSummary: z.string().min(20, "Please provide a more detailed summary."),
  anomalousDataPoints: z.string().min(20, "Please describe the anomalies in more detail."),
});

const sampleData = {
  electionDataSummary: "The recent mayoral election in Metropolis shows a city-wide voter turnout of 62%. In the downtown core (District A), turnout was significantly higher at 75%, while suburban District C had a turnout of only 45%. Demographic data indicates a higher participation rate among voters aged 50 and above.",
  anomalousDataPoints: "In precinct 24 of District C, the reported voter turnout is 98%, which is an extreme outlier compared to the district's average of 45% and the city's average of 62%. Additionally, in this precinct, over 30% of votes were cast in the last hour of polling, another unusual pattern.",
};


export function TurnoutStatistics() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SuggestVisualizationsOutput | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      electionDataSummary: "",
      anomalousDataPoints: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setLoading(true);
    setResult(null);
    setError(null);
    try {
      const response = await suggestVisualizations(values);
      setResult(response);
    } catch (e) {
      setError("An error occurred while generating suggestions. Please try again.");
      console.error(e);
    } finally {
      setLoading(false);
    }
  };
  
  const handleLoadSample = () => {
    form.setValue("electionDataSummary", sampleData.electionDataSummary);
    form.setValue("anomalousDataPoints", sampleData.anomalousDataPoints);
  };


  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="w-5 h-5 text-accent" />
          <span>Turnout Statistics Tool</span>
        </CardTitle>
        <CardDescription>Use AI to get visualization ideas for anomalous data.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="electionDataSummary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Election Data Summary</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe the overall election data..." {...field} rows={4} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="anomalousDataPoints"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Anomalous Data Points</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe the detected anomalies..." {...field} rows={4} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
             <Button type="button" variant="link" size="sm" className="p-0 h-auto" onClick={handleLoadSample}>
              Load sample data
            </Button>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={loading} className="w-full">
              {loading ? "Analyzing..." : "Suggest Visualizations"}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {loading && (
        <CardContent className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </CardContent>
      )}
      {error && (
        <CardContent>
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </CardContent>
      )}
      {result && (
        <CardContent>
          <Alert>
            <Lightbulb className="w-4 h-4" />
            <AlertTitle>Visualization Suggestions</AlertTitle>
            <AlertDescription className="space-y-4 mt-2">
              <div>
                <h4 className="font-semibold">Suggested Visualizations:</h4>
                <ul className="list-disc pl-5 mt-1">
                  {result.suggestedVisualizations.map((viz, index) => (
                    <li key={index}>{viz}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold">Rationale:</h4>
                <p className="mt-1 text-sm">{result.rationale}</p>
              </div>
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}
