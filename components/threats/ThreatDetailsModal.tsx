'use client';

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import {Threat} from "@/lib/mockData";

interface ThreatDetailsModalProps {
    threat: Threat;
    onClose: () => void;
}

export function ThreatDetailsModal({ threat, onClose }: ThreatDetailsModalProps) {
    const getSeverityColor = (severity: Threat['severity']) => {
        switch (severity) {
            case 'critical':
                return 'bg-destructive/10 text-destructive border-destructive/20';
            case 'high':
                return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
            case 'medium':
                return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20';
            case 'low':
                return 'bg-green-500/10 text-green-500 border-green-500/20';
            default:
                return 'bg-muted text-muted-foreground';
        }
    };

    const getStatusColor = (status: Threat['status']) => {
        switch (status) {
            case 'active':
                return 'bg-destructive/10 text-destructive';
            case 'contained':
                return 'bg-yellow-500/10 text-yellow-500';
            case 'resolved':
                return 'bg-green-500/10 text-green-500';
            default:
                return 'bg-muted text-muted-foreground';
        }
    };

    return (
        <Dialog open={true} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-3">
                        <span>{threat.id}</span>
                        <Badge className={`${getSeverityColor(threat.severity)} border`}>
                            {threat.severity.toUpperCase()}
                        </Badge>
                    </DialogTitle>
                    <DialogDescription>{threat.type}</DialogDescription>
                </DialogHeader>

                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">Status</p>
                            <Badge className={`${getStatusColor(threat.status)} border-0`}>
                                {threat.status.charAt(0).toUpperCase() + threat.status.slice(1)}
                            </Badge>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">Detection Time</p>
                            <p className="text-sm text-foreground">{threat.detectionTime}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">Threat Type</p>
                            <p className="text-sm text-foreground">{threat.type}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground mb-1">Source Location</p>
                            <p className="text-sm text-foreground">{threat.source}</p>
                        </div>
                    </div>

                    <div>
                        <p className="text-sm font-medium text-muted-foreground mb-3">Target Systems</p>
                        <div className="space-y-2">
                            {threat.targetSystems.length > 0 ? (
                                threat.targetSystems.map((system, index) => (
                                    <div key={index} className="p-2 bg-secondary/50 rounded border border-border text-sm">
                                        {system}
                                    </div>
                                ))
                            ) : (
                                <p className="text-sm text-muted-foreground">No target systems identified</p>
                            )}
                        </div>
                    </div>

                    <div className="p-4 bg-secondary/50 rounded-lg border border-border">
                        <p className="text-sm font-medium text-foreground mb-2">Recommended Actions</p>
                        <ul className="text-sm text-muted-foreground space-y-2">
                            <li>• Isolate affected systems from network</li>
                            <li>• Run full security scan on target systems</li>
                            <li>• Review access logs for unauthorized activity</li>
                            <li>• Update security patches if available</li>
                            <li>• Notify security team for further investigation</li>
                        </ul>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
