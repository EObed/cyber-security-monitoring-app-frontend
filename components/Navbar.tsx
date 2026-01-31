'use client';

import React, { useState } from 'react';
import { Bell, User, Settings, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover';

// Mock user data
const currentUser = {
    name: 'John Doe',
    email: 'john@threatwatch.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    initials: 'JD',
};

// Mock notifications
const initialNotifications = [
    {
        id: 1,
        title: 'Critical Alert',
        description: 'Suspicious login attempt detected',
        timestamp: '2 minutes ago',
        read: false,
    },
    {
        id: 2,
        title: 'Malware Detected',
        description: 'Potential malware found in network',
        timestamp: '15 minutes ago',
        read: false,
    },
    {
        id: 3,
        title: 'System Update',
        description: 'Security patch installed successfully',
        timestamp: '1 hour ago',
        read: true,
    },
];

export default function Navbar() {
    const [notifications, setNotifications] = useState(initialNotifications);

    const unreadNotifications = notifications.filter((n) => !n.read);
    const unreadCount = unreadNotifications.length;

    const handleNotificationClick = (notificationId: number) => {
        setNotifications((prev) =>
            prev.map((notification) =>
                notification.id === notificationId
                    ? { ...notification, read: true }
                    : notification
            )
        );
    };

    return (
        <nav className="h-16 bg-card border-b border-border flex items-center justify-between px-6">
            {/* Left side - could add search or breadcrumbs here */}
            <div></div>

            {/* Right side - Notifications and User Menu */}
            <div className="flex items-center gap-4">
                {/* Notifications */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative">
                            <Bell className="w-5 h-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
                            )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-0" align="end">
                        <div className="p-4 border-b border-border">
                            <h3 className="font-semibold text-sm">
                                Notifications {unreadCount > 0 && `(${unreadCount})`}
                            </h3>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                            {unreadNotifications.length > 0 ? (
                                unreadNotifications.map((notification) => (
                                    <div
                                        key={notification.id}
                                        onClick={() => handleNotificationClick(notification.id)}
                                        className={cn(
                                            'p-4 border-b border-border last:border-0 cursor-pointer hover:bg-muted transition-colors',
                                            !notification.read && 'bg-accent/5'
                                        )}
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div className="flex-1">
                                                <p className="font-medium text-sm">{notification.title}</p>
                                                <p className="text-xs text-muted-foreground mt-1">
                                                    {notification.description}
                                                </p>
                                            </div>
                                            {!notification.read && (
                                                <div className="w-2 h-2 bg-accent rounded-full mt-1 flex-shrink-0"></div>
                                            )}
                                        </div>
                                        <p className="text-xs text-muted-foreground mt-2">
                                            {notification.timestamp}
                                        </p>
                                    </div>
                                ))
                            ) : (
                                <div className="p-8 text-center text-muted-foreground">
                                    No notifications
                                </div>
                            )}
                        </div>
                    </PopoverContent>
                </Popover>

                <Separator orientation="vertical" className="h-6" />

                {/* User Menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="gap-2 px-2">
                            <Avatar className="h-8 w-8">
                                <AvatarImage src={currentUser.avatar || "/placeholder.svg"} alt={currentUser.name} />
                                <AvatarFallback>{currentUser.initials}</AvatarFallback>
                            </Avatar>
                            <span className="hidden md:inline text-sm font-medium">
                                {currentUser.name}
                            </span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                        <DropdownMenuLabel className="flex flex-col gap-1">
                            <p>{currentUser.name}</p>
                            <p className="text-xs font-normal text-muted-foreground">
                                {currentUser.email}
                            </p>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem>
                            <User className="w-4 h-4 mr-2" />
                            <span>Profile</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <Settings className="w-4 h-4 mr-2" />
                            <span>Settings</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive">
                            <LogOut className="w-4 h-4 mr-2" />
                            <span>Logout</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </nav>
    );
}