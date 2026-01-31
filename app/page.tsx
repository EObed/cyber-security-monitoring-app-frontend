'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, AlertTriangle, Activity } from 'lucide-react';
import {PERMITTED_CREDENTIALS} from "@/app/constants";
import {useRouter} from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
      e.preventDefault();
      setError('');
      setIsLoading(true);

      // Simulate login attempt
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (!email || !password) {
        setError('Please enter both email and password');
        setIsLoading(false);
        return;
      }

      // Check credentials against permitted list
      const isValidCredentials = PERMITTED_CREDENTIALS.some(
          (cred) => cred.email === email && cred.password === password
      );

      if (isValidCredentials) {
        console.log('Login successful:', {email});
        setEmail('');
        setPassword('');
        router.push('/dashboard');
      } else {
        setError('Invalid credentials');
      }

      setIsLoading(false);
    };


  return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/5 dark:from-background dark:via-background dark:to-accent/10 flex items-center justify-center p-4 relative overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="w-full max-w-md relative z-10">
          {/* Header with logo and branding */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-4">
              <div className="relative">
                <Shield className="w-10 h-10 text-accent" strokeWidth={1.5} />
                <Activity className="w-4 h-4 text-accent absolute bottom-0 right-0 animate-pulse" strokeWidth={2} />
              </div>
              <span className="text-2xl font-bold text-accent">ThreatWatch</span>
            </div>
            <p className="text-sm text-muted-foreground">Real-time Cyber Attack Monitoring</p>
          </div>

          {/* Login card */}
          <Card className="border-border/50 bg-card/50 backdrop-blur-sm shadow-2xl">
            <CardHeader className="space-y-2">
              <CardTitle className="text-2xl text-foreground">Sign In</CardTitle>
              <CardDescription>Monitor threats in real-time. Enter your credentials to continue.</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                    <div className="flex gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                      <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-destructive">{error}</p>
                    </div>
                )}

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email Address
                  </Label>
                  <Input
                      id="email"
                      type="email"
                      placeholder="security@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-input/50 border-border/50 focus:border-accent focus:ring-accent text-foreground placeholder:text-muted-foreground"
                      disabled={isLoading}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground font-medium">
                    Password
                  </Label>
                  <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="bg-input/50 border-border/50 focus:border-accent focus:ring-accent text-foreground placeholder:text-muted-foreground"
                      disabled={isLoading}
                  />
                </div>

                <Button
                    type="submit"
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold h-10"
                    disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </Button>

                {/*<div className="relative">*/}
                {/*  <div className="absolute inset-0 flex items-center">*/}
                {/*    <div className="w-full border-t border-border/30"></div>*/}
                {/*  </div>*/}
                {/*  <div className="relative flex justify-center text-xs uppercase">*/}
                {/*    <span className="px-2 bg-card/50 text-muted-foreground">or</span>*/}
                {/*  </div>*/}
                {/*</div>*/}

                {/*<Button*/}
                {/*    type="button"*/}
                {/*    variant="outline"*/}
                {/*    className="w-full border-border/50 hover:bg-secondary/10 text-foreground bg-transparent"*/}
                {/*    disabled={isLoading}*/}
                {/*>*/}
                {/*  Contact Security Team*/}
                {/*</Button>*/}
              </form>

              {/*<div className="mt-6 pt-4 border-t border-border/30 text-center">*/}
              {/*  <p className="text-xs text-muted-foreground">*/}
              {/*    First time here?{' '}*/}
              {/*    <a href="#" className="text-accent hover:text-accent/80 font-semibold">*/}
              {/*      Request Access*/}
              {/*    </a>*/}
              {/*  </p>*/}
              {/*</div>*/}
            </CardContent>
          </Card>

          {/* Footer security info */}
          <div className="mt-6 text-center text-xs text-muted-foreground">
            <p>🔒 Your connection is encrypted and secure</p>
          </div>
        </div>
      </div>
  );
}
