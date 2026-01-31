'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    LayoutDashboard,
    Shield,
    BarChart3,
    Settings,
    LogOut,
    AlertTriangle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const menuItems = [
    {
        label: 'Dashboard',
        icon: LayoutDashboard,
        href: '/dashboard',
    },
    {
        label: 'Threats',
        icon: AlertTriangle,
        href: '/threats',
    },
    {
        label: 'Detection',
        icon: Shield,
        href: '/detection',
    },
    {
        label: 'Analytics',
        icon: BarChart3,
        href: '/analytics',
    },
    {
        label: 'Settings',
        icon: Settings,
        href: '/settings',
    },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="w-64 bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col">
            {/* Logo Section */}
            <div className="p-6 border-b border-sidebar-border">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-lg bg-sidebar-primary flex items-center justify-center">
                        <Shield className="w-6 h-6 text-sidebar-primary-foreground" />
                    </div>
                    <span className="font-bold text-lg">ThreatWatch</span>
                </Link>
            </div>

            {/* Navigation Menu */}
            <nav className="flex-1 px-3 py-6">
                <div className="space-y-2">
                    {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = pathname === item.href || pathname.startsWith(item.href);

                        return (
                            <Link key={item.href} href={item.href}>
                                <Button
                                    variant="ghost"
                                    className={cn(
                                        'w-full justify-start gap-3 text-base',
                                        isActive && 'bg-sidebar-accent text-sidebar-accent-foreground'
                                    )}
                                >
                                    <Icon className="w-5 h-5" />
                                    <span>{item.label}</span>
                                </Button>
                            </Link>
                        );
                    })}
                </div>
            </nav>

            {/* Logout Section */}
            <div className="p-4 border-t border-sidebar-border">
                <Button
                    variant="ghost"
                    className="w-full justify-start gap-3 text-base text-destructive hover:bg-destructive/10"
                >
                    <LogOut className="w-5 h-5" />
                    <span>Logout</span>
                </Button>
            </div>
        </aside>
    );
}
