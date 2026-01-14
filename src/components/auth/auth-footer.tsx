"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface AuthFooterProps {
    className?: string;
    variant?: "login" | "register";
}

export function AuthFooter({ className, variant = "login" }: AuthFooterProps) {
    if (variant === "register") {
        return (
            <p
                className={cn(
                    "text-center text-[10px] sm:text-xs text-muted-foreground",
                    className
                )}
            >
                Protected by reCAPTCHA -{" "}
                <Link
                    href="/privacy"
                    className="underline hover:text-teal-600 transition-colors"
                >
                    Privacy
                </Link>{" "}
                and{" "}
                <Link
                    href="/terms"
                    className="underline hover:text-teal-600 transition-colors"
                >
                    Terms
                </Link>
            </p>
        );
    }

    return (
        <p
            className={cn(
                "text-center text-[10px] sm:text-xs text-muted-foreground",
                className
            )}
        >
            By continuing, you agree to Clean&apos;s{" "}
            <Link
                href="/terms"
                className="underline hover:text-teal-600 transition-colors"
            >
                Terms of Service
            </Link>{" "}
            and{" "}
            <Link
                href="/privacy"
                className="underline hover:text-teal-600 transition-colors"
            >
                Privacy Policy
            </Link>
        </p>
    );
}
