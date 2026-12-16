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
			className="flex min-h-screen w-full flex-col px-4 pt-20 md:block md:min-h-screen md:px-8 md:pt-14 pb-0"
		>
			<div className="relative isolate mx-auto flex w-full h-full max-w-container flex-1 flex-col gap-8 overflow-hidden bg-background aspect-video md:block">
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
				<div className="pointer-events-none relative z-20 mt-auto flex w-full shrink-0 justify-center overflow-hidden md:absolute md:inset-r-0 md:right-0 md:bottom-0 md:mt-0 md:w-auto md:justify-end md:overflow-visible">
					{/* <div
						className="absolute inset-s-[10%] inset-e-[10%] inset-bs-[20%] inset-be-0 -z-10 rounded-full border-primary border-10 md:inset-s-0 md:inset-e-20 md:inset-bs-60"
						aria-hidden="true"
					/> */}
					<img
					src={backgroundImage}
						className="absolute h-full w-full object-cover inset-s-0 inset-e-0 inset-bs-0 inset-be-0 -z-10 rounded-full md:inset-s-0 md:inset-e-20 md:inset-bs-60"
						aria-hidden="true"
					/>
					<motion.img
						src={maskImage}
						alt=""
						aria-hidden="true"
						className="h-[50vh] w-auto max-w-none shrink-0 origin-bottom md:h-auto md:w-4/5 md:max-w-full md:shrink md:origin-bottom-right"
						style={{ scale: reducedMotion ? 1 : maskScale }}
					/>
				</div>
				<div className="order-first relative z-10 text-left md:absolute md:top-[10%] md:right-[4%] md:left-[5%]">
					<h1
						id="home-title"
						className="m-0 text-[clamp(2.5rem,11vw,5rem)] leading-[1.05] font-bold tracking-[-0.06em] text-foreground wrap-anywhere md:text-6xl xl:text-8xl md:leading-none md:[overflow-wrap:normal]"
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
