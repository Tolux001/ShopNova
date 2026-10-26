"use client";

import type React from "react";
import { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { FirebaseError } from "firebase/app";
import {
	createUserWithEmailAndPassword,
	getAdditionalUserInfo,
	GoogleAuthProvider,
	signInWithPopup,
} from "firebase/auth";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
	Mail,
	Lock,
	ArrowRight,
	Eye,
	EyeOff,
	AlertCircle,
	Check,
	Circle,
} from "lucide-react";
import { auth } from "@/lib/firebase";
import { useOnboardingStore } from "@/lib/onboarding-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { AuthBackground } from "@/components/auth/auth-background";
import { AuthBrandPanel } from "@/components/auth/auth-brand-panel";

/* ----------------------------- password rules ----------------------------- */

type Rule = { id: string; label: string; test: (v: string) => boolean };

const rules: Rule[] = [
	{ id: "len", label: "8+ characters", test: (v) => v.length >= 8 },
	{ id: "upper", label: "Uppercase letter", test: (v) => /[A-Z]/.test(v) },
	{ id: "lower", label: "Lowercase letter", test: (v) => /[a-z]/.test(v) },
	{ id: "num", label: "Number", test: (v) => /\d/.test(v) },
];

const strengthMeta = [
	{ label: "", bar: "bg-muted", text: "text-muted-foreground" },
	{ label: "Weak", bar: "bg-destructive", text: "text-destructive" },
	{ label: "Fair", bar: "bg-amber-500", text: "text-amber-500" },
	{ label: "Good", bar: "bg-emerald-500", text: "text-emerald-500" },
	{ label: "Strong", bar: "bg-emerald-500", text: "text-emerald-500" },
] as const;

/* ------------------------------ auth errors ------------------------------ */

const AUTH_ERRORS: Record<string, string> = {
	"auth/email-already-in-use": "An account with this email already exists.",
	"auth/invalid-email": "That email address doesn't look right.",
	"auth/weak-password": "That password is too weak. Try a stronger one.",
	"auth/operation-not-allowed":
		"Email sign-up is currently unavailable. Please contact support.",
	"auth/too-many-requests": "Too many attempts. Please wait and try again.",
	"auth/network-request-failed":
		"Network error. Check your connection and try again.",
	"auth/popup-blocked":
		"Your browser blocked the Google popup. Allow popups and try again.",
	"auth/account-exists-with-different-credential":
		"An account already exists with this email using a different sign-in method.",
};

const SILENT_CODES = new Set([
	"auth/popup-closed-by-user",
	"auth/cancelled-popup-request",
]);

type FormError = { message: string; existingAccount?: boolean };

function toFormError(err: unknown): FormError | null {
	if (err instanceof FirebaseError) {
		if (SILENT_CODES.has(err.code)) return null;
		return {
			message:
				AUTH_ERRORS[err.code] ?? "Something went wrong. Please try again.",
			existingAccount: err.code === "auth/email-already-in-use",
		};
	}
	return { message: "Something went wrong. Please try again." };
}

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
	const [error, setError] = useState<FormError | null>(null);

	const router = useRouter();
	const { setCompleted } = useOnboardingStore();
	const { toast } = useToast();
	const reduce = useReducedMotion();

	const emailId = useId();
	const passwordId = useId();
	const confirmId = useId();
	const termsId = useId();
	const errorId = useId();

	const busy = loading || providerLoading;

	const passed = useMemo(() => rules.map((r) => r.test(password)), [password]);
	const strength = passed.filter(Boolean).length;
	const meta = strengthMeta[strength];
	const confirmMatches =
		confirmPassword.length > 0 && confirmPassword === password;
	const confirmMismatch =
		confirmPassword.length > 0 && confirmPassword !== password;

	const handleRegister = async (e: React.FormEvent) => {
		e.preventDefault();
		setError(null);

		if (!email.trim()) {
			setError({ message: "Enter your email address." });
			return;
		}
		if (strength < rules.length) {
			setError({
				message: "Your password doesn't meet all the requirements yet.",
			});
			return;
		}
		if (password !== confirmPassword) {
			setError({ message: "Your passwords don't match." });
			return;
		}
		if (!acceptedTerms) {
			setError({
				message: "Please accept the Terms of Service and Privacy Policy.",
			});
			return;
		}

		setLoading(true);
		try {
			await createUserWithEmailAndPassword(auth, email.trim(), password);
			toast({
				title: "Account created!",
				description: "Your ShopNova account is ready. Let's set up your store.",
			});
			router.push("/onboarding");
		} catch (err) {
			setError(toFormError(err));
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleSignUp = async () => {
		setError(null);
		setProviderLoading(true);
		try {
			const result = await signInWithPopup(auth, new GoogleAuthProvider());
			const isNew = getAdditionalUserInfo(result)?.isNewUser ?? false;

			if (isNew) {
				toast({
					title: "Account created!",
					description: "Signed up with Google. Let's set up your store.",
				});
				router.push("/onboarding");
			} else {
				// They already had an account: treat it as a sign-in.
				toast({
					title: "Welcome back!",
					description: "You already had an account, so we signed you in.",
				});
				setCompleted(true);
				router.push("/dashboard");
			}
		} catch (err) {
			setError(toFormError(err));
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
								Create your account
							</h1>
							<p className="mt-2 text-muted-foreground">
								Start building your online store today.
							</p>
						</header>

						<Button
							type="button"
							variant="outline"
							className="h-11 w-full gap-2.5 text-[15px]"
							onClick={handleGoogleSignUp}
							disabled={busy}
							aria-busy={providerLoading}>
							{providerLoading ? (
								<Spinner />
							) : (
								<GoogleIcon className="h-4.5 w-4.5" />
							)}
							{providerLoading ? "Connecting…" : "Sign up with Google"}
						</Button>

						<div className="my-6 flex items-center gap-4">
							<span className="h-px flex-1 bg-border" />
							<span className="text-xs uppercase tracking-wider text-muted-foreground">
								or with email
							</span>
							<span className="h-px flex-1 bg-border" />
						</div>

						<form onSubmit={handleRegister} noValidate className="space-y-4">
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
											<p>
												{error.message}
												{error.existingAccount && (
													<>
														{" "}
														<Link
															href="/auth/login"
															className="font-medium underline underline-offset-4">
															Sign in instead
														</Link>
													</>
												)}
											</p>
										</div>
									</motion.div>
								)}
							</AnimatePresence>

							{/* Email */}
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
										className="h-11 pl-10"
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
										className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
									/>
									<Input
										id={passwordId}
										type={showPassword ? "text" : "password"}
										autoComplete="new-password"
										placeholder="Create a password"
										value={password}
										onChange={(e) => setPassword(e.target.value)}
										disabled={busy}
										aria-describedby={`${passwordId}-rules`}
										className="h-11 pl-10 pr-11"
									/>
									<VisibilityToggle
										shown={showPassword}
										onToggle={() => setShowPassword((v) => !v)}
										disabled={busy}
									/>
								</div>

								{/* Strength meter + rules (appear once typing starts) */}
								<div id={`${passwordId}-rules`}>
									<AnimatePresence initial={false}>
										{password.length > 0 && (
											<motion.div
												initial={reduce ? false : { opacity: 0, height: 0 }}
												animate={{ opacity: 1, height: "auto" }}
												exit={reduce ? undefined : { opacity: 0, height: 0 }}
												className="overflow-hidden">
												<div className="space-y-2.5 pt-2">
													<div className="flex items-center gap-1.5">
														{rules.map((r, i) => (
															<div
																key={r.id}
																aria-hidden
																className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
																	i < strength ? meta.bar : "bg-muted"
																}`}
															/>
														))}
														<span
															className={`ml-2 w-12 text-right text-xs font-medium ${meta.text}`}
															aria-live="polite">
															{meta.label}
														</span>
													</div>
													<ul className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
														{rules.map((r, i) => (
															<li
																key={r.id}
																className={`flex items-center gap-1.5 transition-colors ${
																	passed[i]
																		? "text-emerald-600 dark:text-emerald-400"
																		: "text-muted-foreground"
																}`}>
																{passed[i] ? (
																	<Check className="h-3 w-3 shrink-0" />
																) : (
																	<Circle className="h-3 w-3 shrink-0" />
																)}
																{r.label}
																<span className="sr-only">
																	{passed[i] ? " (met)" : " (not met)"}
																</span>
															</li>
														))}
													</ul>
												</div>
											</motion.div>
										)}
									</AnimatePresence>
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
										className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
									/>
									<Input
										id={confirmId}
										type={showConfirm ? "text" : "password"}
										autoComplete="new-password"
										placeholder="Re-enter your password"
										value={confirmPassword}
										onChange={(e) => setConfirmPassword(e.target.value)}
										disabled={busy}
										aria-invalid={confirmMismatch}
										aria-describedby={`${confirmId}-feedback`}
										className={`h-11 pl-10 pr-11 ${
											confirmMismatch
												? "border-destructive focus-visible:ring-destructive/40"
												: confirmMatches
													? "border-emerald-500 focus-visible:ring-emerald-500/40"
													: ""
										}`}
									/>
									<VisibilityToggle
										shown={showConfirm}
										onToggle={() => setShowConfirm((v) => !v)}
										disabled={busy}
									/>
								</div>
								<div id={`${confirmId}-feedback`} aria-live="polite">
									{confirmMismatch && (
										<p className="text-xs text-destructive">
											Passwords don&apos;t match yet.
										</p>
									)}
									{confirmMatches && (
										<p className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
											<Check className="h-3 w-3" /> Passwords match
										</p>
									)}
								</div>
							</div>

							{/* Terms */}
							<div className="flex items-start gap-2.5 pt-1">
								<input
									id={termsId}
									type="checkbox"
									checked={acceptedTerms}
									onChange={(e) => setAcceptedTerms(e.target.checked)}
									disabled={busy}
									className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-border accent-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
								/>
								<label
									htmlFor={termsId}
									className="cursor-pointer text-xs leading-relaxed text-muted-foreground">
									I agree to ShopNova&apos;s{" "}
									<Link
										href="/legal/terms"
										className="text-primary underline-offset-4 hover:underline">
										Terms of Service
									</Link>{" "}
									and{" "}
									<Link
										href="/legal/privacy"
										className="text-primary underline-offset-4 hover:underline">
										Privacy Policy
									</Link>
									.
								</label>
							</div>

							<Button
								type="submit"
								className="group h-11 w-full text-[15px]"
								disabled={busy}
								aria-busy={loading}>
								{loading ? (
									<span className="flex items-center gap-2">
										<Spinner /> Creating account…
									</span>
								) : (
									<span className="flex items-center gap-2">
										Create account
										<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
									</span>
								)}
							</Button>
						</form>

						<p className="mt-8 text-center text-sm text-muted-foreground">
							Already have an account?{" "}
							<Link
								href="/auth/login"
								className="font-medium text-primary underline-offset-4 hover:underline">
								Sign in
							</Link>
						</p>
					</motion.div>
				</main>
			</div>
		</div>
	);
}

/* ------------------------------ small pieces ------------------------------ */

function VisibilityToggle({
	shown,
	onToggle,
	disabled,
}: {
	shown: boolean;
	onToggle: () => void;
	disabled?: boolean;
}) {
	return (
		<button
			type="button"
			onClick={onToggle}
			disabled={disabled}
			aria-label={shown ? "Hide password" : "Show password"}
			aria-pressed={shown}
			className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
			{shown ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
		</button>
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
