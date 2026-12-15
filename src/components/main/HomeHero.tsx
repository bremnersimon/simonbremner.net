import type { SocialLink } from "@/lib/sanity";
import {
	motion,
	useReducedMotion,
	useScroll,
	useSpring,
	useTransform,
} from "motion/react";
import { useRef } from "react";

type HomeHeroProps = {
	backgroundImage: string;
	maskImage: string;
	description: string;
	socialLinks?: SocialLink[];
};

export function HomeHero({
	backgroundImage,
	maskImage,
	description,
	socialLinks = [],
}: HomeHeroProps) {
	const heroRef = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ["start end", "end start"],
	});
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 100,
		damping: 30,
		mass: 0.4,
	});
	// const backgroundY = useTransform(smoothProgress, [0, 1], ["2%", "-2%"]);
	const maskScale = useTransform(smoothProgress, [0, 1], [0.88, 1.12]);
	const reducedMotion = useReducedMotion();

	return (
		<section
			ref={heroRef}
			id="gallery"
			aria-labelledby="home-title"
			className="w-full px-4 pt-14 pb-20 md:px-8"
		>
			<div className="relative isolate mx-auto aspect-video w-full max-w-[1600px] overflow-hidden bg-background">
				{/* <motion.img
					src={backgroundImage}
					alt=""
					aria-hidden="true"
					className="absolute inset-0 h-full w-full object-cover"
					style={{
						y: reducedMotion ? 0 : backgroundY,
						scale: reducedMotion ? 1 : 1.04,
					}}
				/>
				<div className="absolute inset-0 bg-black/40" aria-hidden="true" /> */}
				<div className="pointer-events-none absolute inset-r-0 bottom-0 right-0 z-20 flex justify-end">
					<div
						className="absolute -z-10 inset-s-0 inset-e-20 inset-bs-60 inset-be-0 bg-primary/50 rounded-full"
						aria-hidden="true"
					/>
					<motion.img
						src={maskImage}
						alt=""
						aria-hidden="true"
						className="h-auto w-4/5 origin-bottom-right"
						style={{ scale: reducedMotion ? 1 : maskScale }}
					/>
				</div>
				<div className="absolute top-[10%] right-[4%] left-[5%] z-10 text-left">
					<h1
						id="home-title"
						className="m-0 text-8xl font-bold tracking-[-0.06em] text-foreground"
					>
						{description}
						<span className="text-primary">.</span>
					</h1>
				</div>
			</div>
			{socialLinks.length > 0 && (
				<nav
					aria-label="Social links"
					className="mx-auto mt-4 flex w-full max-w-[1600px] flex-wrap gap-2"
				>
					{socialLinks.map((link) => (
						<a
							key={link.href}
							href={link.href}
							target={link.isExternal ? "_blank" : undefined}
							rel={link.isExternal ? "noopener noreferrer" : undefined}
							aria-label={link.label}
							className="inline-flex min-h-8 items-center text-sm text-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
						>
							<span className="sr-only">{link.label}</span>
							<img
								src={link.iconUrl}
								alt=""
								aria-hidden="true"
								width={20}
								height={20}
								loading="lazy"
								decoding="async"
								className="shrink-0 object-contain"
								style={{ width: "16px", height: "16px" }}
							/>
						</a>
					))}
				</nav>
			)}
		</section>
	);
}
