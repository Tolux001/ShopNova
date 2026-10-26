"use client";

import type React from "react";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FirebaseError } from "firebase/app";
import {
	signInWithEmailAndPassword,
	GoogleAuthProvider,
	signInWithPopup,
} from "firebase/auth";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Mail, Lock, ArrowRight, Eye, EyeOff, AlertCircle } from "lucide-react";
import { auth } from "@/lib/firebase";
import { useOnboardingStore } from "@/lib/onboarding-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { AuthBackground } from "@/components/auth/auth-background";
import { AuthBrandPanel } from "@/components/auth/auth-brand-panel";

const AUTH_ERRORS: Record<string, string> = {
	"auth/invalid-credential": "Incorrect email or password.",
	"auth/invalid-email": "That email address doesn't look right.",
	"auth/user-disabled":
		"This account has been disabled. Please contact support.",
	"auth/too-many-requests":
		"Too many attempts. Wait a few minutes or reset your password.",
	"auth/network-request-failed":
		"Network error. Check your connection and try again.",
	"auth/popup-blocked":
		"Your browser blocked the Google popup. Allow popups and try again.",
	"auth/account-exists-with-different-credential":
		"An account already exists with this email using a different sign-in method.",
};

// User closed the popup on purpose: not an error worth showing.
const SILENT_CODES = new Set([
	"auth/popup-closed-by-user",
	"auth/cancelled-popup-request",
]);

function getAuthMessage(error: unknown): string | null {
	if (error instanceof FirebaseError) {
		if (SILENT_CODES.has(error.code)) return null;
		return AUTH_ERRORS[error.code] ?? "Something went wrong. Please try again.";
	}
	return "Something went wrong. Please try again.";
}

export default function LoginPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [providerLoading, setProviderLoading] = useState(false);
	const [error, setError] = useState<string | null>(null);

	const router = useRouter();
	const { setCompleted } = useOnboardingStore();
	const { toast } = useToast();
	const reduce = useReducedMotion();

	const emailId = useId();
	const passwordId = useId();
	const errorId = useId();

	const busy = loading || providerLoading;

	const finishLogin = (message: string) => {
		toast({ title: "Welcome back!", description: message });
		setCompleted(true);
		router.push("/dashboard");
	};

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		if (!email.trim() || !password) {
			setError("Enter your email and password to continue.");
			return;
		}

		setLoading(true);
		try {
			await signInWithEmailAndPassword(auth, email.trim(), password);
			finishLogin("You have successfully signed in.");
		} catch (err) {
			setError(getAuthMessage(err));
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleSignIn = async () => {
		setError(null);
		setProviderLoading(true);
		try {
			await signInWithPopup(auth, new GoogleAuthProvider());
			finishLogin("Signed in with Google successfully.");
		} catch (err) {
			setError(getAuthMessage(err));
		} finally {
			setProviderLoading(false);
		}
	};

	const enter = reduce
		? {}
		: {
				initial: { opacity: 0, y: 12 },
				animate: { opacity: 1, y: 0 },
				transition: { duration: 0.45, ease: "easeOut" as const },
			};

	return (
		<div className="relative min-h-screen">
			<AuthBackground />

			<div className="relative z-10 grid min-h-screen lg:grid-cols-[1.1fr_1fr]">
				<AuthBrandPanel />

				<main className="flex items-center justify-center px-5 py-12 sm:px-10">
					<motion.div {...enter} className="w-full max-w-100">
						{/* Mobile brand */}
						<div className="mb-10 flex items-center gap-2.5 lg:hidden">
							<Image src="/shopnova.png" alt="" width={36} height={36} />
							<span className="text-xl font-bold tracking-tight">ShopNova</span>
						</div>

						<header className="mb-8">
							<h1 className="text-3xl font-bold tracking-tight">
								Welcome back
							</h1>
							<p className="mt-2 text-muted-foreground">
								Sign in to manage your store.
							</p>
						</header>

						<Button
							type="button"
							variant="outline"
							className="h-11 w-full gap-2.5 text-[15px] cursor-pointer"
							onClick={handleGoogleSignIn}
							disabled={busy}
							aria-busy={providerLoading}>
							{providerLoading ? (
								<Spinner />
							) : (
								<GoogleIcon className="h-4.5 w-4.5" />
							)}
							{providerLoading ? "Connecting…" : "Continue with Google"}
						</Button>

						<div className="my-6 flex items-center gap-4">
							<span className="h-px flex-1 bg-border" />
							<span className="text-xs uppercase tracking-wider text-muted-foreground">
								or with email
							</span>
							<span className="h-px flex-1 bg-border" />
						</div>

						<form onSubmit={handleLogin} noValidate className="space-y-4">
							<AnimatePresence initial={false}>
								{error && (
									<motion.div
										key="error"
										id={errorId}
										role="alert"
										initial={reduce ? false : { opacity: 0, height: 0 }}
										animate={{ opacity: 1, height: "auto" }}
										exit={reduce ? undefined : { opacity: 0, height: 0 }}
										className="overflow-hidden">
										<div className="flex items-start gap-2.5 rounded-lg border border-destructive/30 bg-destructive/10 px-3.5 py-3 text-sm text-destructive">
											<AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
											<p>{error}</p>
										</div>
									</motion.div>
								)}
							</AnimatePresence>

							<div className="space-y-2">
								<label htmlFor={emailId} className="block text-sm font-medium">
									Email
								</label>
								<div className="relative">
									<Mail
										aria-hidden
										className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
									/>
									<Input
										id={emailId}
										type="email"
										inputMode="email"
										autoComplete="email"
										autoFocus
										placeholder="you@example.com"
										value={email}
										onChange={(e) => setEmail(e.target.value)}
										disabled={busy}
										aria-invalid={!!error}
										aria-describedby={error ? errorId : undefined}
										className="h-11 pl-10"
									/>
								</div>
							</div>

							<div className="space-y-2">
								<div className="flex items-center justify-between">
									<label
										htmlFor={passwordId}
										className="block text-sm font-medium">
										Password
									</label>
									<Link
										href="/auth/forgot-password"
										className="text-sm text-primary underline-offset-4 hover:underline">
										Forgot password?
									</Link>
								</div>
								<div className="relative">
									<Lock
										aria-hidden
										className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
									/>
									<Input
										id={passwordId}
										type={showPassword ? "text" : "password"}
										autoComplete="current-password"
										placeholder="Enter your password"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										disabled={busy}
										aria-invalid={!!error}
										aria-describedby={error ? errorId : undefined}
										className="h-11 pl-10 pr-11"
									/>
									<button
										type="button"
										onClick={() => setShowPassword((v) => !v)}
										disabled={busy}
										aria-label={
											showPassword ? "Hide password" : "Show password"
										}
										aria-pressed={showPassword}
										className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
										{showPassword ? (
											<EyeOff className="h-4 w-4" />
										) : (
											<Eye className="h-4 w-4" />
										)}
									</button>
								</div>
							</div>

							<Button
								type="submit"
								className="group h-11 w-full text-[15px]"
								disabled={busy}
								aria-busy={loading}>
								{loading ? (
									<span className="flex items-center gap-2">
										<Spinner /> Signing in…
									</span>
								) : (
									<span className="flex items-center gap-2">
										Sign in
										<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
									</span>
								)}
							</Button>
						</form>

						<p className="mt-8 text-center text-sm text-muted-foreground">
							New to ShopNova?{" "}
							<Link
								href="/auth/register"
								className="font-medium text-primary underline-offset-4 hover:underline">
								Create an account
							</Link>
						</p>
					</motion.div>
				</main>
			</div>
		</div>
	);
}

function Spinner() {
	return (
		<span
			aria-hidden
			className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
		/>
	);
}

function GoogleIcon({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 24 24" aria-hidden="true">
			<path
				fill="#4285F4"
				d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
			/>
			<path
				fill="#34A853"
				d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
			/>
			<path
				fill="#FBBC05"
				d="M5.84 14.1a6.6 6.6 0 0 1 0-4.2V7.06H2.18a11 11 0 0 0 0 9.88l3.66-2.84z"
			/>
			<path
				fill="#EA4335"
				d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.06l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38z"
			/>
		</svg>
	);
}
