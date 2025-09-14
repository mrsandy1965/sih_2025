'use client';

import { useState, useTransition } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowRight, Bot, Loader2, Sparkles } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import { getSmartMappingSuggestions } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import type { SuggestMappingOutput } from '@/ai/flows/smart-mapping-suggestions';

const terminologies = ['NAMASTE', 'ICD-11 TM2', 'ICD-11 Biomedicine'];

const formSchema = z.object({
  sourceTerminology: z.string().min(1, 'Source terminology is required.'),
  sourceCode: z.string().min(1, 'Source code is required.'),
  targetTerminology: z.string().min(1, 'Target terminology is required.'),
}).refine(data => data.sourceTerminology !== data.targetTerminology, {
    message: "Source and target terminologies must be different.",
    path: ["targetTerminology"],
});

type FormValues = z.infer<typeof formSchema>;

export function SmartMapper() {
  const [isPending, startTransition] = useTransition();
  const [suggestions, setSuggestions] = useState<SuggestMappingOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      sourceTerminology: 'NAMASTE',
      sourceCode: 'N15.0',
      targetTerminology: 'ICD-11 TM2',
    },
  });

  const onSubmit = (values: FormValues) => {
    setSuggestions(null);
    startTransition(async () => {
      const result = await getSmartMappingSuggestions(values);
      if (result.success) {
        setSuggestions(result.data);
      } else {
        toast({
          variant: 'destructive',
          title: 'An error occurred',
          description: result.error,
        });
      }
    });
  };

  return (
    <Card>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardHeader>
            <CardTitle>Terminology Mapping</CardTitle>
            <CardDescription>
              Enter a source code and select terminologies to get AI-powered mapping suggestions.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-3">
            <FormField
              control={form.control}
              name="sourceTerminology"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source Terminology</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a source" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {terminologies.map((term) => (
                        <SelectItem key={term} value={term}>
                          {term}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="sourceCode"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Source Code</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., N15.0" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="targetTerminology"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Terminology</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a target" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {terminologies.map((term) => (
                        <SelectItem key={term} value={term}>
                          {term}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Get Suggestions
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>

      {isPending && (
         <div className="p-6 pt-0 text-center">
            <p className="text-muted-foreground">AI is thinking...</p>
         </div>
      )}

      {suggestions && (
        <div className="p-6 pt-0">
          <h3 className="mb-4 text-lg font-semibold">Suggested Mappings</h3>
          {suggestions.suggestedMappings.length > 0 ? (
            <div className="space-y-4">
              {suggestions.suggestedMappings.map((mapping, index) => (
                <Alert key={index}>
                  <Bot className="h-4 w-4" />
                  <AlertTitle className="flex items-center justify-between">
                    <span>{mapping.targetCode}</span>
                    <span className="font-mono text-sm text-primary">
                      Confidence: {(mapping.confidence * 100).toFixed(0)}%
                    </span>
                  </AlertTitle>
                  <AlertDescription>{mapping.rationale}</AlertDescription>
                </Alert>
              ))}
            </div>
          ) : (
             <p className="text-center text-muted-foreground">No suggestions found for this combination.</p>
          )}
        </div>
      )}
    </Card>
  );
}
