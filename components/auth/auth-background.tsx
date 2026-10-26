"use client";

import { motion, useReducedMotion } from "framer-motion";

export function AuthBackground() {
	const reduce = useReducedMotion();

	const drift = (x: number, y: number, duration: number) =>
		reduce
			? {}
			: {
					animate: { x: [0, x, 0], y: [0, y, 0] },
					transition: {
						duration,
						repeat: Infinity,
						ease: "easeInOut" as const,
					},
				};

	return (
		<div
			aria-hidden="true"
			className="fixed inset-0 z-0 overflow-hidden bg-background">
			{/* Soft drifting glows (transform-only, cheap to animate) */}
			<motion.div
				{...drift(40, 30, 18)}
				className="pointer-events-none absolute left-[-10%] top-[-10%] h-150 w-150 rounded-full bg-primary/20 blur-[120px]"
			/>
			<motion.div
				{...drift(-30, 40, 22)}
				className="pointer-events-none absolute bottom-[-15%] left-[25%] h-125 w-125 rounded-full bg-accent/15 blur-[120px]"
			/>

			{/* Subtle grid, faded toward the edges */}
			<div
				className="absolute inset-0 opacity-[0.06]"
				style={{
					backgroundImage:
						"linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
					backgroundSize: "48px 48px",
					maskImage:
						"radial-gradient(ellipse 70% 60% at 30% 40%, #000 30%, transparent 100%)",
					WebkitMaskImage:
						"radial-gradient(ellipse 70% 60% at 30% 40%, #000 30%, transparent 100%)",
				}}
			/>
		</div>
	);
}
