'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Calendar } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {ANALYTICS_DATA, TimePeriod} from "@/lib/mockData";
import {ThreatTrendsChart} from "@/components/analytics/ThreatTrendsChart";
import {ThreatTypeChart} from "@/components/analytics/ThreatTypeChart";
import {SeverityDistributionChart} from "@/components/analytics/SeverityDistributionChart";
import {TopAffectedSystemsChart} from "@/components/analytics/TopAffectedSystemsChart";

export default function AnalyticsPage() {
    const [selectedPeriod, setSelectedPeriod] = useState<TimePeriod>('7days');
    const [customDateOpen, setCustomDateOpen] = useState(false);

    const data = ANALYTICS_DATA[selectedPeriod];

    return (
        <div className="space-y-6 p-4">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Analytics</h1>
                    <p className="text-muted-foreground mt-1">Threat trends and security insights</p>
                </div>
            </div>

            {/* Time Period Selector */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-lg">Time Period</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex flex-wrap gap-2">
                        <Button
                            onClick={() => setSelectedPeriod('7days')}
                            variant={selectedPeriod === '7days' ? 'default' : 'outline'}
                        >
                            Last 7 Days
                        </Button>
                        <Button
                            onClick={() => setSelectedPeriod('30days')}
                            variant={selectedPeriod === '30days' ? 'default' : 'outline'}
                        >
                            Last 30 Days
                        </Button>
                        <Button
                            onClick={() => setSelectedPeriod('90days')}
                            variant={selectedPeriod === '90days' ? 'default' : 'outline'}
                        >
                            Last 90 Days
                        </Button>
                    </div>

                </CardContent>
            </Card>

            {/* Charts Grid */}
            <div className="grid gap-6 lg:grid-cols-2">
                <ThreatTrendsChart data={data.threatTrends} />
                <ThreatTypeChart data={data.threatTypeDistribution} />
                <SeverityDistributionChart data={data.severityDistribution} />
                <TopAffectedSystemsChart data={data.topAffectedSystems} />
            </div>
        </div>
    );
}
