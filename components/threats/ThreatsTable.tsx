'use client';

import { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Eye, Lock, Trash2, MoreVertical } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {MOCK_THREATS, Threat} from "@/lib/mockData";
import {ThreatDetailsModal} from "@/components/threats/ThreatDetailsModal";

export function ThreatsTable() {
    const [selectedThreat, setSelectedThreat] = useState<Threat | null>(null);
    const [threats, setThreats] = useState<Threat[]>(MOCK_THREATS);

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

    const handleQuarantine = (threatId: string) => {
        setThreats(
            threats.map((threat) =>
                threat.id === threatId ? { ...threat, status: 'contained' as const } : threat
            )
        );
    };

    const handleDelete = (threatId: string) => {
        setThreats(threats.filter((threat) => threat.id !== threatId));
    };

    return (
        <>
            <Card className="bg-card border-border">
                <CardHeader>
                    <CardTitle>Active Threats</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Threat ID</TableHead>
                                    <TableHead>Type</TableHead>
                                    <TableHead>Severity</TableHead>
                                    <TableHead>Status</TableHead>
                                    <TableHead>Source</TableHead>
                                    <TableHead>Detection Time</TableHead>
                                    <TableHead>Target Systems</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {threats.length === 0 ? (
                                    <TableRow>
                                        <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                                            No threats detected
                                        </TableCell>
                                    </TableRow>
                                ) : (
                                    threats.map((threat) => (
                                        <TableRow key={threat.id}>
                                            <TableCell className="font-mono text-sm font-medium">
                                                {threat.id}
                                            </TableCell>
                                            <TableCell>{threat.type}</TableCell>
                                            <TableCell>
                                                <Badge className={`${getSeverityColor(threat.severity)} border`}>
                                                    {threat.severity.toUpperCase()}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>
                                                <Badge className={`${getStatusColor(threat.status)} border-0`}>
                                                    {threat.status.charAt(0).toUpperCase() + threat.status.slice(1)}
                                                </Badge>
                                            </TableCell>
                                            <TableCell>{threat.source}</TableCell>
                                            <TableCell className="text-sm text-muted-foreground">
                                                {threat.detectionTime}
                                            </TableCell>
                                            <TableCell>
                                                <div className="text-sm">
                                                    {threat.targetSystems.length > 0 ? (
                                                        <span className="text-muted-foreground">
                              {threat.targetSystems.length} system{threat.targetSystems.length > 1 ? 's' : ''}
                            </span>
                                                    ) : (
                                                        <span className="text-muted-foreground">-</span>
                                                    )}
                                                </div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="sm">
                                                            <MoreVertical className="w-4 h-4" />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-48">
                                                        <DropdownMenuItem
                                                            onClick={() => setSelectedThreat(threat)}
                                                            className="cursor-pointer"
                                                        >
                                                            <Eye className="w-4 h-4 mr-2" />
                                                            View Details
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => handleQuarantine(threat.id)}
                                                            className="cursor-pointer"
                                                            disabled={threat.status === 'contained'}
                                                        >
                                                            <Lock className="w-4 h-4 mr-2" />
                                                            Quarantine
                                                        </DropdownMenuItem>
                                                        <DropdownMenuItem
                                                            onClick={() => handleDelete(threat.id)}
                                                            className="cursor-pointer text-destructive focus:text-destructive"
                                                        >
                                                            <Trash2 className="w-4 h-4 mr-2" />
                                                            Delete
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            {selectedThreat && (
                <ThreatDetailsModal
                    threat={selectedThreat}
                    onClose={() => setSelectedThreat(null)}
                />
            )}
        </>
    );
}
