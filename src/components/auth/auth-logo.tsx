"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface AuthLogoProps {
    className?: string;
    size?: "sm" | "md";
}

export function AuthLogo({ className, size = "md" }: AuthLogoProps) {
    const sizes = {
        sm: {
            container: "w-8 h-8 rounded-lg",
            icon: "w-4 h-4",
            text: "text-xl",
        },
        md: {
            container: "w-10 h-10 rounded-xl",
            icon: "w-5 h-5",
            text: "text-2xl",
        },
    };

    const s = sizes[size];

    return (
        <div className={cn("text-center", className)}>
            <Link href="/" className="inline-flex items-center gap-2 group">
                <div
                    className={cn(
                        "bg-gradient-to-br from-teal-500 to-emerald-500 flex items-center justify-center",
                        "shadow-lg shadow-teal-500/25 group-hover:shadow-teal-500/40 transition-shadow",
                        s.container
                    )}
                >
                    <Sparkles className={cn("text-white", s.icon)} />
                </div>
                <span
                    className={cn(
                        "font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent",
                        s.text
                    )}
                >
                    Clean
                </span>
            </Link>
        </div>
    );
}
