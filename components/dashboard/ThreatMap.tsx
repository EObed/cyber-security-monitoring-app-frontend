'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MapPin, Globe } from 'lucide-react';

interface ThreatLocation {
    district: string;
    threats: number;
    severity: 'critical' | 'high' | 'medium';
    threatType: string;
}

export function ThreatMap() {
    const threatLocations: ThreatLocation[] = [
        { district: 'Osu-Labadi', threats: 34, severity: 'critical', threatType: 'Malware Distribution' },
        { district: 'Cantonments', threats: 28, severity: 'high', threatType: 'DDoS Attacks' },
        { district: 'East Legon', threats: 21, severity: 'high', threatType: 'Phishing Campaigns' },
        { district: 'Teshie', threats: 15, severity: 'medium', threatType: 'Suspicious Activity' },
        { district: 'Accra CBD', threats: 42, severity: 'critical', threatType: 'Ransomware Attempts' },
    ];

    const getSeverityColor = (severity: 'critical' | 'high' | 'medium') => {
        switch (severity) {
            case 'critical':
                return 'bg-primary/10 text-primary border-primary/30';
            case 'high':
                return 'bg-orange-500/10 text-orange-600 border-orange-500/30';
            case 'medium':
                return 'bg-yellow-500/10 text-yellow-600 border-yellow-500/30';
            default:
                return '';
        }
    };

    const getSeverityBadgeColor = (severity: 'critical' | 'high' | 'medium') => {
        switch (severity) {
            case 'critical':
                return 'bg-primary text-white';
            case 'high':
                return 'bg-orange-500 text-white';
            case 'medium':
                return 'bg-yellow-500 text-white';
            default:
                return '';
        }
    };

    return (
        <Card className="border-primary/20 col-span-2">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-lg flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary" />
                            Accra Threat Monitor
                        </CardTitle>
                        <CardDescription>Active cyber threats across Accra districts</CardDescription>
                    </div>
                    <div className="text-xs text-muted-foreground bg-secondary/50 px-3 py-1 rounded-full">
                        Live Monitoring
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <div className="space-y-3">
                    {threatLocations.map((location, index) => (
                        <div
                            key={index}
                            className={`p-3 rounded-lg border transition-colors hover:border-primary/50 cursor-pointer ${getSeverityColor(location.severity)}`}
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <p className="font-medium text-sm">{location.district}</p>
                                        <span className={`px-2 py-0.5 rounded text-xs font-bold ${getSeverityBadgeColor(location.severity)}`}>
                      {location.severity.toUpperCase()}
                    </span>
                                    </div>
                                    <p className="text-xs text-muted-foreground">
                                        {location.threatType}
                                    </p>
                                    <p className="text-xs text-muted-foreground mt-0.5">
                                        {location.threats} active threat{location.threats > 1 ? 's' : ''}
                                    </p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-primary" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </CardContent>
        </Card>
    );
}
