"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Sparkles, Store, BarChart3, Zap, CheckCircle2 } from "lucide-react";

const highlights = [
	{ icon: Store, label: "Launch a storefront in minutes" },
	{ icon: BarChart3, label: "Real-time sales & inventory insights" },
	{ icon: Zap, label: "Automations that scale with you" },
];

export function AuthBrandPanel() {
	const reduce = useReducedMotion();

	return (
		<aside className="relative hidden lg:flex flex-col justify-between p-12 xl:p-16 border-r border-white/5">
			<motion.div
				initial={reduce ? false : { opacity: 0, y: -8 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.5 }}
				className="flex items-center gap-2.5">
				<div className="w-10 h-10 rounded-2xl bg-linear-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/25">
					<Sparkles className="w-5 h-5 text-primary-foreground" />
				</div>
				<span className="text-2xl font-bold tracking-tight">ShopNova</span>
			</motion.div>

			<motion.div
				initial={reduce ? false : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.1 }}
				className="max-w-md">
				<h1 className="text-4xl xl:text-5xl font-bold leading-[1.1] tracking-tight">
					The commerce OS for{" "}
					<span className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent">
						modern brands
					</span>
					.
				</h1>
				<p className="mt-5 text-muted-foreground text-lg leading-relaxed">
					Everything you need to sell, scale, and stay in control — in one
					beautifully simple dashboard.
				</p>

				<ul className="mt-10 space-y-4">
					{highlights.map(({ icon: Icon, label }, i) => (
						<motion.li
							key={label}
							initial={reduce ? false : { opacity: 0, x: -12 }}
							animate={{ opacity: 1, x: 0 }}
							transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
							className="flex items-center gap-3 text-sm">
							<span className="grid place-items-center w-9 h-9 rounded-xl bg-primary/10 text-primary border border-primary/15">
								<Icon className="w-4 h-4" />
							</span>
							<span className="text-foreground/90">{label}</span>
						</motion.li>
					))}
				</ul>
			</motion.div>

			<motion.figure
				initial={reduce ? false : { opacity: 0, y: 16 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.6, delay: 0.3 }}
				className="max-w-md rounded-2xl border border-white/10 bg-card/50 backdrop-blur-md p-5 shadow-xl">
				<blockquote className="text-sm leading-relaxed text-foreground/90">
					“We migrated in an afternoon and cut our ops time in half. ShopNova
					just works.”
				</blockquote>
				<figcaption className="mt-4 flex items-center gap-3">
					<div className="w-9 h-9 rounded-full bg-linear-to-br from-primary/70 to-accent/70" />
					<div className="text-xs">
						<p className="font-medium">Maya Chen</p>
						<p className="text-muted-foreground">Founder, Ember Goods</p>
					</div>
					<CheckCircle2 className="w-4 h-4 text-primary ml-auto" />
				</figcaption>
			</motion.figure>
		</aside>
	);
}
