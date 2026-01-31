'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { AlertTriangle } from 'lucide-react';

interface SeverityDistributionChartProps {
    data: Array<{
        severity: 'critical' | 'high' | 'medium' | 'low';
        count: number;
    }>;
}

const SEVERITY_COLORS = {
    critical: '#dc2626',
    high: '#ea580c',
    medium: '#eab308',
    low: '#16a34a',
};

export function SeverityDistributionChart({ data }: SeverityDistributionChartProps) {
    return (
        <Card>
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-primary" />
                            Severity Distribution
                        </CardTitle>
                        <CardDescription>Threat severity breakdown</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="w-full h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                            <XAxis dataKey="severity" stroke="var(--muted-foreground)" />
                            <YAxis stroke="var(--muted-foreground)" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'var(--card)',
                                    border: `1px solid var(--border)`,
                                    borderRadius: 'var(--radius)',
                                }}
                            />
                            <Bar dataKey="count" fill="var(--primary)" radius={[8, 8, 0, 0]}>
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={SEVERITY_COLORS[entry.severity as keyof typeof SEVERITY_COLORS]}
                                    />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
