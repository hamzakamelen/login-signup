"use client";

import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
    compact?: boolean;
}

export const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
    ({ label, error, compact = false, className, id, ...props }, ref) => {
        return (
            <div className={compact ? "space-y-1" : "space-y-2"}>
                <Label
                    htmlFor={id}
                    className={cn(
                        "font-medium",
                        compact ? "text-xs sm:text-sm" : "text-sm"
                    )}
                >
                    {label}
                </Label>
                <Input
                    ref={ref}
                    id={id}
                    className={cn(
                        compact ? "h-9 sm:h-10 text-sm" : "h-11",
                        error && "border-red-500 focus-visible:ring-red-500",
                        className
                    )}
                    {...props}
                />
                {error && (
                    <p className={cn("text-red-500", compact ? "text-xs" : "text-sm")}>
                        {error}
                    </p>
                )}
            </div>
        );
    }
);

FormField.displayName = "FormField";
