'use client';

import React from "react"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, Shield, Zap, TrendingUp } from 'lucide-react';

interface StatCard {
    icon: React.ReactNode;
    label: string;
    value: number | string;
    trend?: string;
    trendPositive?: boolean;
}

export function ThreatStatistics() {
    const stats: StatCard[] = [
        {
            icon: <AlertTriangle className="w-5 h-5" />,
            label: 'Critical Alerts',
            value: 12,
            trend: '+3 today',
            trendPositive: false,
        },
        {
            icon: <Shield className="w-5 h-5" />,
            label: 'Active Threats',
            value: 847,
            trend: '+24% week',
            trendPositive: false,
        },
        {
            icon: <Zap className="w-5 h-5" />,
            label: 'Incidents Resolved',
            value: 156,
            trend: '+12 today',
            trendPositive: true,
        },
        {
            icon: <TrendingUp className="w-5 h-5" />,
            label: 'System Health',
            value: '94%',
            trend: 'Stable',
            trendPositive: true,
        },
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, index) => (
                <Card key={index} className="border-primary/20 hover:border-primary/40  transition-colors">
                    <CardHeader className="pb-3">
                        <div className="flex items-start justify-between">
                            <div className="space-y-2 flex-1">
                                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
                            </div>
                            <div className="text-primary bg-primary/10 p-2 rounded-lg">{stat.icon}</div>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2">
                            <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                            {stat.trend && (
                                <p className={`text-xs font-medium ${stat.trendPositive ? 'text-green-500' : 'text-primary'}`}>
                                    {stat.trend}
                                </p>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
