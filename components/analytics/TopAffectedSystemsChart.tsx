'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Server } from 'lucide-react';

interface TopAffectedSystemsChartProps {
    data: Array<{
        system: string;
        attacks: number;
        district: string;
    }>;
}

export function TopAffectedSystemsChart({ data }: TopAffectedSystemsChartProps) {
    const maxAttacks = Math.max(...data.map((d) => d.attacks));

    const systemColors: Record<string, string> = {
        'Email Server': 'bg-red-500',
        'Web Gateway': 'bg-blue-500',
        'DNS Filter': 'bg-green-500',
        'Firewall': 'bg-yellow-500',
        'File Server': 'bg-purple-500',
    };

    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <Server className="w-5 h-5 text-primary" />
                            Top Affected Systems
                        </CardTitle>
                        <CardDescription>Most targeted infrastructure</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {data.map((item, index) => (
                        <div key={index} className="space-y-2">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-sm">{item.system}</p>
                                    <p className="text-xs text-muted-foreground">{item.district}</p>
                                </div>
                                <span className="text-sm font-bold">{item.attacks}</span>
                            </div>
                            <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                                <div
                                    className={`h-full rounded-full transition-all ${
                                        systemColors[item.system] || 'bg-primary'
                                    }`}
                                    style={{ width: `${(item.attacks / maxAttacks) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}