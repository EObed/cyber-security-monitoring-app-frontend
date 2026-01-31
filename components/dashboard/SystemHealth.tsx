'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { CheckCircle2, AlertCircle } from 'lucide-react';

interface SystemStatus {
    name: string;
    status: 'healthy' | 'warning' | 'critical';
    value: number;
}

export function SystemHealth() {
    const systems: SystemStatus[] = [
        { name: 'Firewall', status: 'healthy', value: 98 },
        { name: 'IDS/IPS', status: 'healthy', value: 99 },
        { name: 'DNS Filter', status: 'warning', value: 75 },
        { name: 'VPN Gateway', status: 'healthy', value: 96 },
        { name: 'Email Gateway', status: 'healthy', value: 94 },
    ];

    const getStatusColor = (status: 'healthy' | 'warning' | 'critical') => {
        switch (status) {
            case 'healthy':
                return 'bg-green-500/20 text-green-600';
            case 'warning':
                return 'bg-yellow-500/20 text-yellow-600';
            case 'critical':
                return 'bg-primary/20 text-primary';
            default:
                return '';
        }
    };

    const getProgressColor = (status: 'healthy' | 'warning' | 'critical') => {
        switch (status) {
            case 'healthy':
                return '[&>div]:bg-green-500';
            case 'warning':
                return '[&>div]:bg-yellow-500';
            case 'critical':
                return '[&>div]:bg-primary';
            default:
                return '';
        }
    };


    const getStatusIcon = (status: 'healthy' | 'warning' | 'critical') => {
        if (status === 'healthy') {
            return <CheckCircle2 className="w-4 h-4" />;
        }
        return <AlertCircle className="w-4 h-4" />;
    };

    return (
        <Card className="border-primary/20 h-full">
            <CardHeader>
                <CardTitle className="text-lg">System Health</CardTitle>
                <CardDescription>Monitored systems status</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                {systems.map((system, index) => (
                    <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground flex items-center gap-2">
                {system.name}
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${getStatusColor(system.status)}`}>
                  {getStatusIcon(system.status)}
                </span>
              </span>
                            <span className="text-xs text-muted-foreground">{system.value}%</span>
                        </div>
                        <Progress value={system.value} className={`h-2 ${getProgressColor(system.status)}`} />
                    </div>
                ))}
                <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground text-center py-2">All systems operational</p>
                </div>
            </CardContent>
        </Card>
    );
}
