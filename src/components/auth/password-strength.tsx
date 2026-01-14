"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface PasswordStrengthProps {
    password: string;
    className?: string;
}

type StrengthLevel = "weak" | "fair" | "good" | "strong";

interface StrengthConfig {
    label: string;
    color: string;
    bgColor: string;
    bars: number;
}

const strengthConfig: Record<StrengthLevel, StrengthConfig> = {
    weak: { label: "Weak", color: "text-red-500", bgColor: "bg-red-500", bars: 1 },
    fair: { label: "Fair", color: "text-orange-500", bgColor: "bg-orange-500", bars: 2 },
    good: { label: "Good", color: "text-amber-500", bgColor: "bg-amber-500", bars: 3 },
    strong: { label: "Strong", color: "text-emerald-500", bgColor: "bg-emerald-500", bars: 4 },
};

function calculateStrength(password: string): StrengthLevel {
    if (!password) return "weak";

    let score = 0;

    // Length checks
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;

    // Character type checks
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^a-zA-Z0-9]/.test(password)) score++;

    // Map score to strength level
    if (score <= 2) return "weak";
    if (score <= 3) return "fair";
    if (score <= 5) return "good";
    return "strong";
}

export function PasswordStrength({ password, className }: PasswordStrengthProps) {
    const strength = calculateStrength(password);
    const config = strengthConfig[strength];

    if (!password) return null;

    return (
        <div className={cn("space-y-2", className)}>
            <div className="flex gap-1">
                {[1, 2, 3, 4].map((bar) => (
                    <div
                        key={bar}
                        className={cn(
                            "h-1 flex-1 rounded-full transition-all duration-300",
                            bar <= config.bars ? config.bgColor : "bg-muted"
                        )}
                    />
                ))}
            </div>
            <p className={cn("text-xs font-medium", config.color)}>
                Password strength: {config.label}
            </p>
        </div>
    );
}
