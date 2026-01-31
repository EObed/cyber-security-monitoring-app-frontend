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
