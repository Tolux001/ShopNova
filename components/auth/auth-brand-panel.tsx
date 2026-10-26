"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TrendingUp, ShoppingBag, CheckCircle2 } from "lucide-react";
import Image from "next/image";

const stats = [
	{ label: "Revenue", value: "$24.8k", change: "+12.4%" },
	{ label: "Orders", value: "1,284", change: "+8.1%" },
];

export function AuthBrandPanel() {
	const reduce = useReducedMotion();

	const fadeUp = (delay = 0) =>
		reduce
			? {}
			: {
					initial: { opacity: 0, y: 16 },
					animate: { opacity: 1, y: 0 },
					transition: { duration: 0.55, delay, ease: "easeOut" as const },
				};

	return (
		<aside className="relative hidden flex-col justify-between overflow-hidden border-r border-white/5 bg-card/30 p-12 backdrop-blur-sm lg:flex xl:p-16">
			{/* Brand */}
			<motion.div {...fadeUp(0)} className="flex items-center gap-2.5">
				<Image src="/shopnova.png" alt="" width={40} height={40} />
				<span className="text-xl font-bold tracking-tight">ShopNova</span>
			</motion.div>

			{/* Headline + preview */}
			<div className="max-w-xl">
				<motion.h2
					{...fadeUp(0.08)}
					className="text-4xl mt-4 font-bold leading-[1.1] tracking-tight xl:text-5xl">
					Create a reliable store and{" "}
					<span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
						scale your business
					</span>
				</motion.h2>
				<motion.p
					{...fadeUp(0.16)}
					className="mt-5 max-w-md text-lg leading-relaxed text-muted-foreground">
					Storefront, payments, inventory and insights, all in one simple
					dashboard.
				</motion.p>

				{/* Dashboard preview */}
				<motion.div
					{...fadeUp(0.26)}
					className="relative mt-2 rounded-2xl border border-white/10 bg-card/60 p-5 shadow-2xl backdrop-blur-md">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-2 text-sm font-medium">
							<span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/10 text-primary">
								<TrendingUp className="h-4 w-4" />
							</span>
							This week
						</div>
						<span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
							Live
						</span>
					</div>

					<div className="mt-5 grid grid-cols-2 gap-3">
						{stats.map((s) => (
							<div
								key={s.label}
								className="rounded-xl border border-white/5 bg-background/40 p-3.5">
								<p className="text-xs text-muted-foreground">{s.label}</p>
								<p className="mt-1 text-xl font-semibold tabular-nums">
									{s.value}
								</p>
								<p className="mt-0.5 text-xs font-medium text-primary">
									{s.change}
								</p>
							</div>
						))}
					</div>

					<svg
						viewBox="0 0 320 80"
						className="mt-4 h-20 w-full"
						fill="none"
						aria-hidden="true">
						<defs>
							<linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
								<stop
									offset="0%"
									stopColor="var(--primary)"
									stopOpacity="0.25"
								/>
								<stop
									offset="100%"
									stopColor="var(--primary)"
									stopOpacity="0"
								/>
							</linearGradient>
						</defs>
						<path
							d="M0 62 C30 58 40 40 70 44 S115 66 145 48 S195 14 225 26 S285 40 320 10 V80 H0 Z"
							fill="url(#spark-fill)"
						/>
						<motion.path
							d="M0 62 C30 58 40 40 70 44 S115 66 145 48 S195 14 225 26 S285 40 320 10"
							stroke="var(--primary)"
							strokeWidth="2.5"
							strokeLinecap="round"
							initial={reduce ? false : { pathLength: 0 }}
							animate={{ pathLength: 1 }}
							transition={{ duration: 1.4, delay: 0.5, ease: "easeInOut" }}
						/>
					</svg>

					{/* Floating notification */}
					<motion.div
						initial={reduce ? false : { opacity: 0, x: 16 }}
						animate={{ opacity: 1, x: 0 }}
						transition={{ duration: 0.5, delay: 1.1 }}
						className="absolute -bottom-5 -right-4 flex items-center gap-2.5 rounded-xl border border-white/10 bg-card px-3.5 py-2.5 shadow-xl xl:-right-8">
						<span className="grid h-8 w-8 place-items-center rounded-lg bg-accent/15 text-accent">
							<ShoppingBag className="h-4 w-4" />
						</span>
						<div className="text-xs">
							<p className="font-medium">New order #1285</p>
							<p className="text-muted-foreground">Just now</p>
						</div>
					</motion.div>
				</motion.div>
			</div>

			{/* Testimonial */}
			<motion.figure {...fadeUp(0.4)} className="max-w-md">
				<blockquote className="text-sm leading-relaxed text-foreground/90">
					“We migrated in an afternoon and cut our ops time in half. ShopNova
					just works.”
				</blockquote>
				<figcaption className="mt-4 flex items-center gap-3">
					<div className="h-9 w-9 rounded-full bg-linear-to-br from-primary/70 to-accent/70" />
					<div className="text-xs">
						<p className="font-medium">Toluwalase Peter</p>
						<p className="text-muted-foreground">Founder, Tolux001</p>
					</div>
					<CheckCircle2 className="ml-1 h-4 w-4 text-primary" />
				</figcaption>
			</motion.figure>
		</aside>
	);
}
