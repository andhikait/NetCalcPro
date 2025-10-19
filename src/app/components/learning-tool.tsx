"use client";

import { useState, useTransition } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { explainNetworkConcept, ExplainNetworkConceptOutput } from '@/ai/flows/explain-network-concept';
import { BrainCircuit, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';

export default function LearningTool() {
    const [concept, setConcept] = useState('');
    const [explanation, setExplanation] = useState<ExplainNetworkConceptOutput | null>(null);
    const [isPending, startTransition] = useTransition();
    const { toast } = useToast();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!concept) {
            toast({
                title: 'No concept entered',
                description: 'Please enter a networking concept to explain.',
                variant: 'destructive',
            });
            return;
        }

        startTransition(async () => {
            setExplanation(null);
            try {
                const result = await explainNetworkConcept({ concept });
                setExplanation(result);
            } catch (error) {
                console.error("AI flow error:", error);
                toast({
                    title: 'An error occurred',
                    description: 'Could not fetch explanation. Please try again.',
                    variant: 'destructive',
                });
            }
        });
    };
    
    const prefillConcept = (text: string) => {
        setConcept(text);
    }

    return (
        <Card className="sticky top-8">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <BrainCircuit className="h-6 w-6 text-primary" />
                    Contextual Learning Tool
                </CardTitle>
                <CardDescription>
                    Get AI-powered explanations for networking concepts.
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Input
                            placeholder="e.g., Subnetting, CIDR, OSI Model"
                            value={concept}
                            onChange={(e) => setConcept(e.target.value)}
                        />
                        <div className="flex flex-wrap gap-2">
                            <Button type="button" size="sm" variant="outline" onClick={() => prefillConcept('Subnetting')}>Subnetting</Button>
                            <Button type="button" size="sm" variant="outline" onClick={() => prefillConcept('CIDR')}>CIDR</Button>
                            <Button type="button" size="sm" variant="outline" onClick={() => prefillConcept('IP Class')}>IP Class</Button>
                        </div>
                    </div>
                    <Button type="submit" className="w-full" disabled={isPending}>
                        {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        Explain Concept
                    </Button>
                </CardContent>
            </form>
            <CardFooter>
                <div className="w-full space-y-4">
                    {isPending && (
                        <div className="space-y-2">
                            <Skeleton className="h-4 w-1/3" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-3/4" />
                        </div>
                    )}
                    {explanation && (
                        <div className="prose prose-sm prose-invert max-w-none text-sm text-muted-foreground animate-in fade-in-0 duration-500">
                           <p className="whitespace-pre-wrap">{explanation.explanation}</p>
                        </div>
                    )}
                </div>
            </CardFooter>
        </Card>
    );
}
