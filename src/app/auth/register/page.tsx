"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { PasswordInput } from "@/components/auth/password-input";
import { PasswordStrength } from "@/components/auth/password-strength";
import { LoadingButton } from "@/components/auth/loading-button";
import { SocialLoginButtons } from "@/components/auth/social-login-buttons";
import { AuthIllustration } from "@/components/auth/auth-illustration";
import { AuthLogo } from "@/components/auth/auth-logo";
import { AuthFooter } from "@/components/auth/auth-footer";

// ============================================================================
// Form Schema
// ============================================================================

const registerSchema = z
    .object({
        companyName: z
            .string()
            .min(2, "Company name must be at least 2 characters"),
        fullName: z.string().min(2, "Full name must be at least 2 characters"),
        email: z.string().email("Please enter a valid work email address"),
        password: z
            .string()
            .min(8, "Password must be at least 8 characters")
            .regex(/[a-z]/, "Must contain a lowercase letter")
            .regex(/[A-Z]/, "Must contain an uppercase letter")
            .regex(/[0-9]/, "Must contain a number"),
        confirmPassword: z.string(),
        acceptTerms: z.boolean().refine((val) => val === true, {
            message: "You must accept the terms",
        }),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

type RegisterFormData = z.infer<typeof registerSchema>;

// ============================================================================
// Register Page Component
// ============================================================================

export default function RegisterPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = React.useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors, isValid },
    } = useForm<RegisterFormData>({
        resolver: zodResolver(registerSchema),
        mode: "onChange",
        defaultValues: {
            companyName: "",
            fullName: "",
            email: "",
            password: "",
            confirmPassword: "",
            acceptTerms: false,
        },
    });

    const password = watch("password");
    const acceptTerms = watch("acceptTerms");

    const onSubmit = async (data: RegisterFormData) => {
        setIsLoading(true);

        // TODO: Replace with actual API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log("Registration attempt:", data);

        setIsLoading(false);

        // Redirect to login page after successful registration
        router.push("/auth/login");
    };

    const handleSocialSignup = (provider: string) => {
        alert(`${provider} signup (Connect your OAuth)`);
    };

    return (
        <div className="min-h-screen h-screen flex overflow-hidden">
            {/* Left: Illustration (desktop only) */}
            <AuthIllustration className="w-1/2 max-w-2xl" />

            {/* Right: Register Form */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-50/50 overflow-y-auto">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <AuthLogo size="sm" className="mb-4 lg:hidden" />

                    {/* Register Card */}
                    <Card className="border-0 shadow-2xl shadow-gray-200/50 bg-white">
                        <CardHeader className="space-y-1 pb-2 pt-4">
                            <CardTitle className="text-lg sm:text-xl font-semibold text-center tracking-tight">
                                Create your account
                            </CardTitle>
                            <CardDescription className="text-center text-xs sm:text-sm">
                                Start your 14-day free trial
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="pb-4 px-4 sm:px-6">
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
                                {/* Company & Full Name Row */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label htmlFor="companyName" className="text-xs sm:text-sm font-medium">
                                            Company Name
                                        </Label>
                                        <Input
                                            id="companyName"
                                            type="text"
                                            placeholder="Acme Cleaning"
                                            autoComplete="organization"
                                            className={`h-9 sm:h-10 text-sm ${errors.companyName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                            {...register("companyName")}
                                        />
                                        {errors.companyName && (
                                            <p className="text-xs text-red-500">{errors.companyName.message}</p>
                                        )}
                                    </div>

                                    <div className="space-y-1">
                                        <Label htmlFor="fullName" className="text-xs sm:text-sm font-medium">
                                            Full Name
                                        </Label>
                                        <Input
                                            id="fullName"
                                            type="text"
                                            placeholder="John Smith"
                                            autoComplete="name"
                                            className={`h-9 sm:h-10 text-sm ${errors.fullName ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                            {...register("fullName")}
                                        />
                                        {errors.fullName && (
                                            <p className="text-xs text-red-500">{errors.fullName.message}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Email Field */}
                                <div className="space-y-1">
                                    <Label htmlFor="email" className="text-xs sm:text-sm font-medium">
                                        Work Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="john@company.com"
                                        autoComplete="email"
                                        className={`h-9 sm:h-10 text-sm ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                        {...register("email")}
                                    />
                                    {errors.email && (
                                        <p className="text-xs text-red-500">{errors.email.message}</p>
                                    )}
                                </div>

                                {/* Password Row */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="space-y-1">
                                        <Label htmlFor="password" className="text-xs sm:text-sm font-medium">
                                            Password
                                        </Label>
                                        <PasswordInput
                                            id="password"
                                            placeholder="Create password"
                                            autoComplete="new-password"
                                            className="h-9 sm:h-10 text-sm"
                                            {...register("password")}
                                            error={!!errors.password}
                                        />
                                        {errors.password && (
                                            <p className="text-xs text-red-500">{errors.password.message}</p>
                                        )}
                                    </div>

                                    <div className="space-y-1">
                                        <Label htmlFor="confirmPassword" className="text-xs sm:text-sm font-medium">
                                            Confirm Password
                                        </Label>
                                        <PasswordInput
                                            id="confirmPassword"
                                            placeholder="Confirm password"
                                            autoComplete="new-password"
                                            className="h-9 sm:h-10 text-sm"
                                            {...register("confirmPassword")}
                                            error={!!errors.confirmPassword}
                                        />
                                        {errors.confirmPassword && (
                                            <p className="text-xs text-red-500">{errors.confirmPassword.message}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Password Strength Indicator */}
                                <PasswordStrength password={password} />

                                {/* Terms Checkbox */}
                                <div className="flex items-start space-x-2">
                                    <Checkbox
                                        id="acceptTerms"
                                        checked={acceptTerms}
                                        onCheckedChange={(checked) => setValue("acceptTerms", checked as boolean)}
                                        className="mt-0.5 h-4 w-4"
                                    />
                                    <Label
                                        htmlFor="acceptTerms"
                                        className="text-xs font-normal text-muted-foreground cursor-pointer leading-relaxed"
                                    >
                                        I agree to{" "}
                                        <Link href="/terms" className="text-teal-600 hover:text-teal-700 font-medium">
                                            Terms
                                        </Link>{" "}
                                        and{" "}
                                        <Link href="/privacy" className="text-teal-600 hover:text-teal-700 font-medium">
                                            Privacy Policy
                                        </Link>
                                    </Label>
                                </div>
                                {errors.acceptTerms && (
                                    <p className="text-xs text-red-500">{errors.acceptTerms.message}</p>
                                )}

                                {/* Submit Button */}
                                <LoadingButton
                                    type="submit"
                                    className="w-full h-9 sm:h-10 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white text-sm font-medium shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all"
                                    loading={isLoading}
                                    loadingText="Creating..."
                                    disabled={!isValid}
                                >
                                    Create account
                                </LoadingButton>

                                {/* Divider */}
                                <div className="relative my-3">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200" />
                                    </div>
                                    <div className="relative flex justify-center text-xs">
                                        <span className="bg-white px-3 text-muted-foreground">
                                            Or sign up with
                                        </span>
                                    </div>
                                </div>

                                {/* Social Signup */}
                                <SocialLoginButtons
                                    compact
                                    isLoading={isLoading}
                                    onGoogleClick={() => handleSocialSignup("Google")}
                                    onMicrosoftClick={() => handleSocialSignup("Microsoft")}
                                />
                            </form>

                            {/* Sign In Link */}
                            <div className="mt-4 text-center text-xs sm:text-sm">
                                <span className="text-muted-foreground">
                                    Already have an account?{" "}
                                </span>
                                <Link
                                    href="/auth/login"
                                    className="font-semibold text-teal-600 hover:text-teal-700 transition-colors"
                                >
                                    Sign in
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Footer */}
                    <AuthFooter variant="register" className="mt-3" />
                </div>
            </div>
        </div>
    );
}
