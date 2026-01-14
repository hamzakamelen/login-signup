"use client";

import { Building2, Calendar, CreditCard, Users, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

// ============================================================================
// Types & Data
// ============================================================================

interface AuthIllustrationProps {
    className?: string;
}

const FEATURES = [
    "Smart scheduling & route optimization",
    "Real-time team tracking & management",
    "Automated invoicing & payments",
    "Client portal & communication tools",
] as const;

const FEATURE_ICONS = [
    { icon: Calendar, label: "Scheduling" },
    { icon: Users, label: "Teams" },
    { icon: CreditCard, label: "Billing" },
] as const;

// ============================================================================
// Sub-Components
// ============================================================================

function DecorativeBackground() {
    return (
        <div className="absolute inset-0 overflow-hidden">
            <div className="absolute -top-1/4 -right-1/4 w-[600px] h-[600px] bg-white/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-1/4 -left-1/4 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 rounded-full blur-2xl" />
        </div>
    );
}

function GridPattern() {
    return (
        <div
            className="absolute inset-0 opacity-10"
            style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
        />
    );
}

function FeatureList() {
    return (
        <div className="text-left space-y-3 mb-8">
            {FEATURES.map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-white/90 shrink-0" />
                    <span className="text-white/90 text-sm">{feature}</span>
                </div>
            ))}
        </div>
    );
}

function FeatureIcons() {
    return (
        <div className="grid grid-cols-3 gap-4">
            {FEATURE_ICONS.map(({ icon: Icon, label }, index) => (
                <div key={index} className="flex flex-col items-center gap-2">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20">
                        <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-white/90">{label}</span>
                </div>
            ))}
        </div>
    );
}

// ============================================================================
// Main Component
// ============================================================================

export function AuthIllustration({ className }: AuthIllustrationProps) {
    return (
        <div
            className={cn(
                "relative hidden lg:flex flex-col items-center justify-center p-8 overflow-hidden",
                "bg-gradient-to-br from-teal-600 via-teal-500 to-emerald-500",
                className
            )}
        >
            {/* Background Elements */}
            <DecorativeBackground />
            <GridPattern />

            {/* Content */}
            <div className="relative z-10 text-center text-white max-w-lg">
                {/* Logo Icon */}
                <div className="mb-6 flex justify-center">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30 shadow-2xl">
                        <Building2 className="w-8 h-8 text-white" />
                    </div>
                </div>

                {/* Tagline */}
                <h2 className="text-3xl font-bold mb-3 tracking-tight">
                    Simplify Cleaning Operations
                </h2>
                <p className="text-lg text-white/90 mb-6 font-medium">
                    Plan. Track. Pay.
                </p>

                {/* Features */}
                <FeatureList />
                <FeatureIcons />
            </div>
        </div>
    );
}
