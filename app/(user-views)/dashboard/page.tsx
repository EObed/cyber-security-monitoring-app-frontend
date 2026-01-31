'use client';


import {ThreatStatistics} from "@/components/dashboard/ThreatStatistics";
import {ThreatMap} from "@/components/dashboard/ThreatMap";
import {SystemHealth} from "@/components/dashboard/SystemHealth";

export default function DashboardPage() {
    return (
        <main className="flex-1 p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
                    <p className="text-sm text-muted-foreground mt-1">Real-time cyber threat monitoring and analysis</p>
                </div>
            </div>

            {/* Threat Statistics Cards */}
            <ThreatStatistics />

            {/* Threat Map and System Health */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <ThreatMap />
                </div>
                <div>
                    <SystemHealth />
                </div>
            </div>
        </main>
    );
}
