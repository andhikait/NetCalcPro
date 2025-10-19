"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Binary, Hash } from 'lucide-react';

const BinaryDecimalConverter = () => {
    const [binaryInput, setBinaryInput] = useState('11000000');
    
    const { decimalValue, error } = useMemo(() => {
        if (!binaryInput) {
            return { decimalValue: 0, error: '' };
        }
        if (!/^[01]+$/.test(binaryInput)) {
            return { decimalValue: null, error: 'Invalid binary input. Only 0s and 1s are allowed.' };
        }
        if (binaryInput.length > 53) { // Max safe integer in JS can be exceeded
            return { decimalValue: null, error: 'Binary string is too long to be safely converted.'};
        }
        return { decimalValue: parseInt(binaryInput, 2), error: ''};
    }, [binaryInput]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Binary className="h-6 w-6" />
                    Binary to Decimal Converter
                </CardTitle>
                <CardDescription>Enter a binary number to see its decimal equivalent.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid gap-2">
                    <Label htmlFor="binary-input">Binary Input</Label>
                    <Input
                        id="binary-input"
                        value={binaryInput}
                        onChange={(e) => setBinaryInput(e.target.value)}
                        className={`font-mono text-lg ${error ? 'border-destructive ring-destructive' : ''}`}
                        placeholder="e.g., 11001001"
                        maxLength={53}
                    />
                     {error && <p className="text-sm text-destructive">{error}</p>}
                </div>
                <div className="flex items-center justify-between rounded-lg bg-muted p-4">
                     <div className="flex items-center gap-3">
                        <Hash className="h-6 w-6 text-primary" />
                        <p className="text-lg text-muted-foreground">Decimal Value</p>
                    </div>
                    <p className="font-mono text-3xl font-bold text-primary">
                        {decimalValue !== null ? decimalValue.toLocaleString() : '...'}
                    </p>
                </div>
            </CardContent>
        </Card>
    );
};

export default BinaryDecimalConverter;
