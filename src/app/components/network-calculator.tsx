"use client";

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { calculateSubnet } from '@/lib/ip-utils';
import { Separator } from '@/components/ui/separator';
import { Network, Binary, CheckCircle2, AlertCircle, Server, Users, Laptop, Globe, Route } from 'lucide-react';

const ResultRow = ({ label, value, icon }: { label: string, value: string | number, icon: React.ReactNode }) => (
    <div className="flex items-center justify-between py-3">
        <div className="flex items-center gap-3">
            {icon}
            <p className="text-sm text-muted-foreground">{label}</p>
        </div>
        <p className="font-mono text-sm font-medium text-accent">{value}</p>
    </div>
);

const BinaryRow = ({ label, value }: { label: string, value: string }) => (
    <div>
        <Label className="text-xs text-muted-foreground">{label}</Label>
        <p className="font-mono text-sm sm:text-base text-primary tracking-wider break-all">{value}</p>
    </div>
);

const NetworkCalculator = () => {
    const [ipAddress, setIpAddress] = useState('192.168.1.10');
    const [cidr, setCidr] = useState(24);

    const networkInfo = useMemo(() => calculateSubnet(ipAddress, cidr), [ipAddress, cidr]);
    const animationKey = useMemo(() => JSON.stringify(networkInfo), [networkInfo]);

    return (
        <div className="space-y-8">
            <Card className="overflow-hidden">
                <CardHeader>
                    <CardTitle>IP & Subnet Details</CardTitle>
                    <CardDescription>Enter an IP address and select a subnet mask.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid gap-2">
                        <Label htmlFor="ip-address">IPv4 Address</Label>
                        <Input
                            id="ip-address"
                            value={ipAddress}
                            onChange={(e) => setIpAddress(e.target.value)}
                            className="font-mono text-lg"
                            placeholder="e.g., 192.168.1.1"
                        />
                    </div>
                    <div className="grid gap-3">
                        <div className="flex justify-between items-center">
                            <Label htmlFor="cidr">Subnet Mask (CIDR)</Label>
                            <span className="font-mono text-lg text-primary">/{cidr}</span>
                        </div>
                        <Slider
                            id="cidr"
                            min={0}
                            max={32}
                            step={1}
                            value={[cidr]}
                            onValueChange={(value) => setCidr(value[0])}
                        />
                         <p className="text-sm text-muted-foreground font-mono text-center">{networkInfo.subnetMask}</p>
                    </div>
                </CardContent>
            </Card>

            <div key={animationKey} className="space-y-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <div className="space-y-1">
                            <CardTitle>Network Results</CardTitle>
                            <CardDescription>Calculated network properties.</CardDescription>
                        </div>
                        {networkInfo.isValid ? <CheckCircle2 className="h-6 w-6 text-primary"/> : <AlertCircle className="h-6 w-6 text-destructive"/>}
                    </CardHeader>
                    <CardContent>
                        <ResultRow label="IP Class" value={networkInfo.ipClass} icon={<Globe className="w-4 h-4 text-accent/70" />} />
                        <Separator />
                        <ResultRow label="Network Address" value={networkInfo.networkAddress} icon={<Network className="w-4 h-4 text-accent/70" />} />
                        <Separator />
                        <ResultRow label="Broadcast Address" value={networkInfo.broadcastAddress} icon={<Route className="w-4 h-4 text-accent/70" />} />
                        <Separator />
                        <ResultRow label="First Usable Host" value={networkInfo.firstUsableHost} icon={<Laptop className="w-4 h-4 text-accent/70" />} />
                        <Separator />
                        <ResultRow label="Last Usable Host" value={networkInfo.lastUsableHost} icon={<Laptop className="w-4 h-4 text-accent/70" />} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>Host Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ResultRow label="Total Hosts" value={networkInfo.totalHosts.toLocaleString()} icon={<Server className="w-4 h-4 text-accent/70" />} />
                        <Separator />
                        <ResultRow label="Usable Hosts" value={networkInfo.usableHosts.toLocaleString()} icon={<Users className="w-4 h-4 text-accent/70" />} />
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><Binary className="h-5 w-5"/> Binary Representation</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <BinaryRow label="IPv4 Address" value={networkInfo.binaryIp} />
                        <BinaryRow label="Subnet Mask" value={networkInfo.binaryMask} />
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

export default NetworkCalculator;
