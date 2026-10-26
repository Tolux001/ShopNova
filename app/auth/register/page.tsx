"use client";

import type React from "react";
import { useMemo, useState, useId } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
	createUserWithEmailAndPassword,
	GoogleAuthProvider,
	signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { motion, useReducedMotion } from "framer-motion";
import {
	Mail,
	Lock,
	ArrowRight,
	ShieldCheck,
	Eye,
	EyeOff,
	Sparkles,
	Check,
	X,
} from "lucide-react";
import { AuthBackground } from "@/components/auth/auth-background";
import { AuthBrandPanel } from "@/components/auth/auth-brand-panel";

/* ----------------------------- password rules ----------------------------- */

type Rule = { id: string; label: string; test: (v: string) => boolean };

const rules: Rule[] = [
	{ id: "len", label: "At least 8 characters", test: (v) => v.length >= 8 },
	{ id: "upper", label: "One uppercase letter", test: (v) => /[A-Z]/.test(v) },
	{ id: "lower", label: "One lowercase letter", test: (v) => /[a-z]/.test(v) },
	{ id: "num", label: "One number", test: (v) => /\d/.test(v) },
];

function scorePassword(v: string) {
	return rules.reduce((n, r) => n + (r.test(v) ? 1 : 0), 0);
}

const strengthMeta = [
	{ label: "", bar: "bg-muted", text: "text-muted-foreground" },
	{ label: "Weak", bar: "bg-destructive", text: "text-destructive" },
	{ label: "Fair", bar: "bg-amber-500", text: "text-amber-500" },
	{ label: "Good", bar: "bg-emerald-500", text: "text-emerald-500" },
	{ label: "Strong", bar: "bg-emerald-500", text: "text-emerald-500" },
] as const;

/* --------------------------------- page ---------------------------------- */

export default function RegisterPage() {
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [confirmPassword, setConfirmPassword] = useState("");
	const [acceptedTerms, setAcceptedTerms] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirm, setShowConfirm] = useState(false);
	const [loading, setLoading] = useState(false);
	const [providerLoading, setProviderLoading] = useState(false);

	const router = useRouter();
	const { toast } = useToast();
	const reduce = useReducedMotion();

	const emailId = useId();
	const passwordId = useId();
	const confirmId = useId();
	const termsId = useId();

	const strength = useMemo(() => scorePassword(password), [password]);
	const meta = strengthMeta[strength];
	const confirmMatches =
		confirmPassword.length > 0 && confirmPassword === password;
	const confirmMismatch =
		confirmPassword.length > 0 && confirmPassword !== password;
	const canSubmit =
		!!email &&
		strength === rules.length &&
		confirmMatches &&
		acceptedTerms &&
		!loading &&
		!providerLoading;

	const busy = loading || providerLoading;

	const finishSignup = (message: string) => {
		toast({ title: "Account created!", description: message });
		router.push("/onboarding");
	};

	const handleRegister = async (e: React.FormEvent) => {
		e.preventDefault();
		if (password !== confirmPassword) {
			toast({
				title: "Passwords don't match",
				description: "Please make sure both passwords are identical.",
				variant: "destructive",
			});
			return;
		}
		if (strength < rules.length) {
			toast({
				title: "Password is too weak",
				description: "Please satisfy all password requirements.",
				variant: "destructive",
			});
			return;
		}
		setLoading(true);
		try {
			await createUserWithEmailAndPassword(auth, email.trim(), password);
			finishSignup("Your ShopNova account is ready. Let's set up your store.");
		} catch (error: unknown) {
			const message =
				error instanceof Error
					? error.message
					: "Sign-up failed. Please try again.";
			toast({
				title: "Couldn't create account",
				description: message,
				variant: "destructive",
			});
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleSignUp = async () => {
		setProviderLoading(true);
		try {
			const provider = new GoogleAuthProvider();
			await signInWithPopup(auth, provider);
			finishSignup("Signed up with Google successfully.");
		} catch (error: unknown) {
			const message =
				error instanceof Error
					? error.message
					: "Google sign-up failed. Please try again.";
			toast({
				title: "Couldn't create account",
				description: message,
				variant: "destructive",
			});
		} finally {
			setProviderLoading(false);
		}
	};

	const enter = reduce
		? {}
		: {
				initial: { opacity: 0, y: 16 },
				animate: { opacity: 1, y: 0 },
				transition: { duration: 0.5, ease: "easeOut" as const },
			};

	return (
		<div className="relative min-h-screen">
			<AuthBackground />

			<div className="relative z-10 min-h-screen grid lg:grid-cols-2">
				<AuthBrandPanel />

				<main className="flex items-center justify-center px-4 py-10 sm:px-8">
					<motion.div {...enter} className="w-full max-w-md">
						<Card className="border border-white/10 bg-card/80 backdrop-blur-xl shadow-2xl">
							<CardHeader className="space-y-1 text-center sm:text-left">
								<div className="lg:hidden flex items-center justify-center gap-2 mb-3">
									<div className="w-9 h-9 rounded-xl bg-linear-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25">
										<Sparkles className="w-4 h-4 text-primary-foreground" />
									</div>
									<span className="text-xl font-bold tracking-tight">
										ShopNova
									</span>
								</div>
								<CardTitle className="text-2xl sm:text-3xl font-bold leading-tight">
									Create your account
								</CardTitle>
								<CardDescription>
									Join ShopNova and start building your online store today.
								</CardDescription>
							</CardHeader>

							<CardContent className="space-y-5">
								<form
									onSubmit={handleRegister}
									className="space-y-4"
									noValidate>
									{/* Email */}
									<div className="space-y-2">
										<label
											htmlFor={emailId}
											className="block text-sm font-medium">
											Email address
										</label>
										<div className="relative">
											<Mail
												aria-hidden
												className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
											/>
											<Input
												id={emailId}
												type="email"
												inputMode="email"
												autoComplete="email"
												placeholder="you@example.com"
												value={email}
												onChange={(e) => setEmail(e.target.value)}
												required
												disabled={busy}
												className="pl-10"
											/>
										</div>
									</div>

									{/* Password */}
									<div className="space-y-2">
										<label
											htmlFor={passwordId}
											className="block text-sm font-medium">
											Password
										</label>
										<div className="relative">
											<Lock
												aria-hidden
												className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
											/>
											<Input
												id={passwordId}
												type={showPassword ? "text" : "password"}
												autoComplete="new-password"
												placeholder="Create a strong password"
												value={password}
												onChange={(e) => setPassword(e.target.value)}
												required
												disabled={busy}
												className="pl-10 pr-11"
												aria-describedby={`${passwordId}-strength`}
											/>
											<button
												type="button"
												onClick={() => setShowPassword((v) => !v)}
												disabled={busy}
												aria-label={
													showPassword ? "Hide password" : "Show password"
												}
												aria-pressed={showPassword}
												className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
												{showPassword ? (
													<EyeOff className="w-4 h-4" />
												) : (
													<Eye className="w-4 h-4" />
												)}
											</button>
										</div>

										{/* Strength meter + rules */}
										<div
											id={`${passwordId}-strength`}
											className="space-y-2 pt-1">
											<div className="flex items-center gap-1.5" aria-hidden>
												{rules.map((_, i) => (
													<div
														key={i}
														className={`h-1 flex-1 rounded-full transition-colors ${
															i < strength ? meta.bar : "bg-muted"
														}`}
													/>
												))}
												{password.length > 0 && (
													<span
														className={`text-xs font-medium ml-2 ${meta.text}`}>
														{meta.label}
													</span>
												)}
											</div>
											<ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1 text-xs">
												{rules.map((r) => {
													const ok = r.test(password);
													return (
														<li
															key={r.id}
															className={`flex items-center gap-1.5 ${
																ok
																	? "text-emerald-600 dark:text-emerald-400"
																	: "text-muted-foreground"
															}`}>
															{ok ? (
																<Check className="w-3 h-3 shrink-0" />
															) : (
																<X className="w-3 h-3 shrink-0" />
															)}
															{r.label}
														</li>
													);
												})}
											</ul>
										</div>
									</div>

									{/* Confirm password */}
									<div className="space-y-2">
										<label
											htmlFor={confirmId}
											className="block text-sm font-medium">
											Confirm password
										</label>
										<div className="relative">
											<Lock
												aria-hidden
												className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
											/>
											<Input
												id={confirmId}
												type={showConfirm ? "text" : "password"}
												autoComplete="new-password"
												placeholder="Re-enter your password"
												value={confirmPassword}
												onChange={(e) => setConfirmPassword(e.target.value)}
												required
												disabled={busy}
												className={`pl-10 pr-11 ${
													confirmMismatch
														? "border-destructive focus-visible:ring-destructive"
														: confirmMatches
															? "border-emerald-500 focus-visible:ring-emerald-500"
															: ""
												}`}
												aria-invalid={confirmMismatch}
												aria-describedby={`${confirmId}-feedback`}
											/>
											<button
												type="button"
												onClick={() => setShowConfirm((v) => !v)}
												disabled={busy}
												aria-label={
													showConfirm ? "Hide password" : "Show password"
												}
												aria-pressed={showConfirm}
												className="absolute right-2 top-1/2 -translate-y-1/2 grid place-items-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
												{showConfirm ? (
													<EyeOff className="w-4 h-4" />
												) : (
													<Eye className="w-4 h-4" />
												)}
											</button>
										</div>
										<p
											id={`${confirmId}-feedback`}
											className={`text-xs min-h-4 ${
												confirmMismatch
													? "text-destructive"
													: confirmMatches
														? "text-emerald-600 dark:text-emerald-400"
														: "text-transparent"
											}`}
											aria-live="polite">
											{confirmMismatch
												? "Passwords don't match."
												: confirmMatches
													? "Passwords match."
													: "placeholder"}
										</p>
									</div>

									{/* Terms */}
									<div className="flex items-start gap-2 pt-1">
										<input
											id={termsId}
											type="checkbox"
											checked={acceptedTerms}
											onChange={(e) => setAcceptedTerms(e.target.checked)}
											disabled={busy}
											className="mt-0.5 h-4 w-4 rounded border-border text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
										/>
										<label
											htmlFor={termsId}
											className="text-xs text-muted-foreground leading-relaxed">
											I agree to ShopNova&apos;s{" "}
											<Link
												href="/legal/terms"
												className="text-primary hover:underline underline-offset-4">
												Terms of Service
											</Link>{" "}
											and{" "}
											<Link
												href="/legal/privacy"
												className="text-primary hover:underline underline-offset-4">
												Privacy Policy
											</Link>
											.
										</label>
									</div>

									<Button
										type="submit"
										className="w-full h-11 text-base group"
										disabled={!canSubmit}
										aria-busy={loading}>
										{loading ? (
											<span className="flex items-center justify-center gap-2">
												<span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
												Creating account…
											</span>
										) : (
											<span className="flex items-center justify-center gap-2">
												Create Account
												<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
											</span>
										)}
									</Button>
								</form>

								<div className="relative">
									<div className="absolute inset-0 flex items-center">
										<span className="w-full border-t border-border" />
									</div>
									<div className="relative flex justify-center text-xs uppercase tracking-wider">
										<span className="px-3 bg-card text-muted-foreground">
											Or continue with
										</span>
									</div>
								</div>

								<Button
									type="button"
									variant="outline"
									className="w-full h-11"
									onClick={handleGoogleSignUp}
									disabled={busy}
									aria-busy={providerLoading}>
									{providerLoading ? (
										<span className="flex items-center justify-center gap-2">
											<span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
											Connecting…
										</span>
									) : (
										<span className="flex items-center justify-center gap-2.5">
											<GoogleIcon className="w-4 h-4" />
											Sign up with Google
										</span>
									)}
								</Button>
							</CardContent>

							<CardFooter className="flex flex-col gap-3 pt-6">
								<p className="text-sm text-muted-foreground text-center">
									Already have an account?{" "}
									<Link
										href="/auth/login"
										className="text-primary font-medium hover:underline underline-offset-4 transition-colors">
										Sign in
									</Link>
								</p>
								<p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
									<ShieldCheck className="w-3.5 h-3.5" />
									Secure sign-up with Firebase
								</p>
							</CardFooter>
						</Card>
					</motion.div>
				</main>
			</div>
		</div>
	);
}

function GoogleIcon({ className }: { className?: string }) {
	return (
		<svg className={className} viewBox="0 0 24 24" aria-hidden="true">
			<path
				fill="#EA4335"
				d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.2s2.7-6.2 6-6.2c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.2 14.6 2.2 12 2.2 6.7 2.2 2.4 6.5 2.4 12s4.3 9.8 9.6 9.8c5.5 0 9.2-3.9 9.2-9.4 0-.6-.06-1.1-.16-1.6H12z"
			/>
		</svg>
	);
}
