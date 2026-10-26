"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AuthBackground() {
	const reduce = useReducedMotion();

	const blob = (delay: number) =>
		reduce
			? {}
			: {
					initial: { scale: 0.85, opacity: 0 },
					animate: { scale: 1, opacity: 0.4 },
					transition: {
						duration: 1.2 + delay,
						repeat: Infinity,
						repeatType: "reverse" as const,
						delay,
						ease: "easeInOut" as const,
					},
				};

	return (
		<div
			aria-hidden="true"
			className="fixed inset-0 overflow-hidden bg-background z-0">
			<motion.div
				{...blob(0)}
				className="absolute top-[-10%] left-[-10%] w-150 h-150 rounded-full bg-primary/25 blur-[120px] pointer-events-none"
			/>
			<motion.div
				{...blob(0.4)}
				className="absolute top-[15%] right-[-15%] w-150 h-150 rounded-full bg-accent/25 blur-[120px] pointer-events-none"
			/>
			<motion.div
				{...blob(0.8)}
				className="absolute bottom-[-15%] left-[20%] w-150 h-150 rounded-full bg-secondary/20 blur-[120px] pointer-events-none"
			/>

			<div
				className="absolute inset-0 opacity-[0.12] pointer-events-none mix-blend-overlay"
				style={{
					backgroundImage:
						"url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
				}}
			/>
		</div>
	);
}
