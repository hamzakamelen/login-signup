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
import { PasswordInput } from "@/components/auth/password-input";
import { LoadingButton } from "@/components/auth/loading-button";
import { SocialLoginButtons } from "@/components/auth/social-login-buttons";
import { AuthIllustration } from "@/components/auth/auth-illustration";
import { AuthLogo } from "@/components/auth/auth-logo";
import { AuthFooter } from "@/components/auth/auth-footer";

// ============================================================================
// Form Schema
// ============================================================================

const loginSchema = z.object({
    email: z.string().email("Please enter a valid email address"),
    password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

// ============================================================================
// Login Page Component
// ============================================================================

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = React.useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors, isValid },
    } = useForm<LoginFormData>({
        resolver: zodResolver(loginSchema),
        mode: "onChange",
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginFormData) => {
        setIsLoading(true);

        // TODO: Replace with actual API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        console.log("Login attempt:", data);
        router.push("/dashboard");

        setIsLoading(false);
    };

    const handleSocialLogin = (provider: string) => {
        alert(`${provider} login (Connect your OAuth)`);
    };

    return (
        <div className="min-h-screen h-screen flex overflow-hidden">
            {/* Left: Illustration (desktop only) */}
            <AuthIllustration className="w-1/2 max-w-2xl" />

            {/* Right: Login Form */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-gray-50/50">
                <div className="w-full max-w-md">
                    {/* Mobile Logo */}
                    <AuthLogo className="mb-6 lg:hidden" />

                    {/* Login Card */}
                    <Card className="border-0 shadow-2xl shadow-gray-200/50 bg-white">
                        <CardHeader className="space-y-1 pb-4">
                            <CardTitle className="text-xl sm:text-2xl font-semibold text-center tracking-tight">
                                Welcome back
                            </CardTitle>
                            <CardDescription className="text-center text-sm sm:text-base">
                                Sign in to your account to continue
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="pb-6">
                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                {/* Email Field */}
                                <div className="space-y-2">
                                    <Label htmlFor="email" className="text-sm font-medium">
                                        Email
                                    </Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="name@company.com"
                                        autoComplete="email"
                                        className={`h-11 ${errors.email ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                                        {...register("email")}
                                    />
                                    {errors.email && (
                                        <p className="text-sm text-red-500">{errors.email.message}</p>
                                    )}
                                </div>

                                {/* Password Field */}
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <Label htmlFor="password" className="text-sm font-medium">
                                            Password
                                        </Label>
                                        <Link
                                            href="/auth/forgot-password"
                                            className="text-sm text-teal-600 hover:text-teal-700 font-medium transition-colors"
                                        >
                                            Forgot password?
                                        </Link>
                                    </div>
                                    <PasswordInput
                                        id="password"
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        className="h-11"
                                        {...register("password")}
                                        error={!!errors.password}
                                    />
                                    {errors.password && (
                                        <p className="text-sm text-red-500">{errors.password.message}</p>
                                    )}
                                </div>

                                {/* Submit Button */}
                                <LoadingButton
                                    type="submit"
                                    className="w-full h-11 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white font-medium shadow-lg shadow-teal-500/25 hover:shadow-teal-500/40 transition-all"
                                    loading={isLoading}
                                    loadingText="Signing in..."
                                    disabled={!isValid}
                                >
                                    Sign in
                                </LoadingButton>

                                {/* Divider */}
                                <div className="relative my-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-gray-200" />
                                    </div>
                                    <div className="relative flex justify-center text-xs sm:text-sm">
                                        <span className="bg-white px-4 text-muted-foreground">
                                            Or continue with
                                        </span>
                                    </div>
                                </div>

                                {/* Social Login */}
                                <SocialLoginButtons
                                    isLoading={isLoading}
                                    onGoogleClick={() => handleSocialLogin("Google")}
                                    onMicrosoftClick={() => handleSocialLogin("Microsoft")}
                                />
                            </form>

                            {/* Sign Up Link */}
                            <div className="mt-6 text-center text-xs sm:text-sm">
                                <span className="text-muted-foreground">
                                    Don't have an account?{" "}
                                </span>
                                <Link
                                    href="/auth/register"
                                    className="font-semibold text-teal-600 hover:text-teal-700 transition-colors"
                                >
                                    Create account
                                </Link>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Footer */}
                    <AuthFooter variant="login" className="mt-4" />
                </div>
            </div>
        </div>
    );
}
