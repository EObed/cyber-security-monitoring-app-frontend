export interface Threat {
    id: string;
    type: string;
    severity: 'critical' | 'high' | 'medium' | 'low';
    status: 'active' | 'contained' | 'resolved';
    source: string;
    detectionTime: string;
    targetSystems: string[];
}

export const MOCK_THREATS: Threat[] = [
    {
        id: 'THR-001',
        type: 'Ransomware',
        severity: 'critical',
        status: 'active',
        source: 'Accra CBD',
        detectionTime: '2024-01-31 14:23:45',
        targetSystems: ['Web Server 1', 'File Server A'],
    },
    {
        id: 'THR-002',
        type: 'DDoS Attack',
        severity: 'high',
        status: 'contained',
        source: 'Osu-Labadi',
        detectionTime: '2024-01-31 12:15:30',
        targetSystems: ['Load Balancer', 'DNS Server'],
    },
    {
        id: 'THR-003',
        type: 'Malware Distribution',
        severity: 'critical',
        status: 'active',
        source: 'Cantonments',
        detectionTime: '2024-01-31 11:45:12',
        targetSystems: ['Email Gateway', 'Endpoint A'],
    },
    {
        id: 'THR-004',
        type: 'Phishing Campaign',
        severity: 'medium',
        status: 'resolved',
        source: 'East Legon',
        detectionTime: '2024-01-31 09:30:00',
        targetSystems: ['User Mailboxes'],
    },
    {
        id: 'THR-005',
        type: 'SQL Injection',
        severity: 'high',
        status: 'active',
        source: 'Teshie',
        detectionTime: '2024-01-31 08:15:22',
        targetSystems: ['Database Server', 'Web Application'],
    },
    {
        id: 'THR-006',
        type: 'Suspicious Activity',
        severity: 'medium',
        status: 'contained',
        source: 'Accra CBD',
        detectionTime: '2024-01-31 07:45:18',
        targetSystems: ['Firewall Log'],
    },
    {
        id: 'THR-007',
        type: 'Privilege Escalation',
        severity: 'high',
        status: 'active',
        source: 'Osu-Labadi',
        detectionTime: '2024-01-31 06:20:05',
        targetSystems: ['Active Directory', 'Endpoint B'],
    },
    {
        id: 'THR-008',
        type: 'Data Exfiltration',
        severity: 'critical',
        status: 'active',
        source: 'Cantonments',
        detectionTime: '2024-01-31 05:10:30',
        targetSystems: ['Database Server', 'Network Traffic'],
    },
];

export type TimePeriod = '7days' | '30days' | '90days';

export interface AnalyticsData {
    threatTrends: Array<{
        date: string;
        threats: number;
    }>;
    threatTypeDistribution: Array<{
        type: string;
        count: number;
    }>;
    severityDistribution: Array<{
        severity: 'critical' | 'high' | 'medium' | 'low';
        count: number;
    }>;
    topAffectedSystems: Array<{
        system: string;
        attacks: number;
        district: string;
    }>;
}

export const ANALYTICS_DATA: Record<TimePeriod, AnalyticsData> = {
    '7days': {
        threatTrends: [
            { date: 'Mon', threats: 24 },
            { date: 'Tue', threats: 34 },
            { date: 'Wed', threats: 28 },
            { date: 'Thu', threats: 42 },
            { date: 'Fri', threats: 38 },
            { date: 'Sat', threats: 31 },
            { date: 'Sun', threats: 29 },
        ],
        threatTypeDistribution: [
            { type: 'Malware', count: 45 },
            { type: 'Phishing', count: 32 },
            { type: 'DDoS', count: 28 },
            { type: 'Ransomware', count: 18 },
            { type: 'Suspicious Activity', count: 12 },
        ],
        severityDistribution: [
            { severity: 'critical', count: 34 },
            { severity: 'high', count: 68 },
            { severity: 'medium', count: 42 },
            { severity: 'low', count: 21 },
        ],
        topAffectedSystems: [
            { system: 'Email Server', attacks: 45, district: 'Accra CBD' },
            { system: 'Web Gateway', attacks: 38, district: 'Osu-Labadi' },
            { system: 'DNS Filter', attacks: 32, district: 'Cantonments' },
            { system: 'Firewall', attacks: 28, district: 'East Legon' },
            { system: 'File Server', attacks: 25, district: 'Teshie' },
        ],
    },
    '30days': {
        threatTrends: [
            { date: 'W1', threats: 156 },
            { date: 'W2', threats: 189 },
            { date: 'W3', threats: 172 },
            { date: 'W4', threats: 204 },
        ],
        threatTypeDistribution: [
            { type: 'Malware', count: 234 },
            { type: 'Phishing', count: 167 },
            { type: 'DDoS', count: 145 },
            { type: 'Ransomware', count: 89 },
            { type: 'Suspicious Activity', count: 56 },
        ],
        severityDistribution: [
            { severity: 'critical', count: 178 },
            { severity: 'high', count: 312 },
            { severity: 'medium', count: 156 },
            { severity: 'low', count: 82 },
        ],
        topAffectedSystems: [
            { system: 'Email Server', attacks: 223, district: 'Accra CBD' },
            { system: 'Web Gateway', attacks: 189, district: 'Osu-Labadi' },
            { system: 'DNS Filter', attacks: 156, district: 'Cantonments' },
            { system: 'Firewall', attacks: 134, district: 'East Legon' },
            { system: 'File Server', attacks: 112, district: 'Teshie' },
        ],
    },
    '90days': {
        threatTrends: [
            { date: 'W1', threats: 456 },
            { date: 'W2', threats: 512 },
            { date: 'W3', threats: 489 },
            { date: 'W4', threats: 567 },
            { date: 'W5', threats: 534 },
            { date: 'W6', threats: 612 },
            { date: 'W7', threats: 589 },
            { date: 'W8', threats: 623 },
            { date: 'W9', threats: 598 },
            { date: 'W10', threats: 671 },
            { date: 'W11', threats: 645 },
            { date: 'W12', threats: 712 },
            { date: 'W13', threats: 689 },
        ],
        threatTypeDistribution: [
            { type: 'Malware', count: 678 },
            { type: 'Phishing', count: 523 },
            { type: 'DDoS', count: 412 },
            { type: 'Ransomware', count: 267 },
            { type: 'Suspicious Activity', count: 189 },
        ],
        severityDistribution: [
            { severity: 'critical', count: 534 },
            { severity: 'high', count: 923 },
            { severity: 'medium', count: 412 },
            { severity: 'low', count: 234 },
        ],
        topAffectedSystems: [
            { system: 'Email Server', attacks: 678, district: 'Accra CBD' },
            { system: 'Web Gateway', attacks: 567, district: 'Osu-Labadi' },
            { system: 'DNS Filter', attacks: 489, district: 'Cantonments' },
            { system: 'Firewall', attacks: 412, district: 'East Legon' },
            { system: 'File Server', attacks: 356, district: 'Teshie' },
        ],
    },
};

