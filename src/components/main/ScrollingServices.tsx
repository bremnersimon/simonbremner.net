import { motion, useScroll, useSpring, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";

import "./scrolling-services.css";

export type ScrollingService = {
	title: string;
	description: string;
	imageSrc: string;
	imageAlt: string;
	linkLabel: string;
	href: string;
};

type ScrollingServicesProps = {
	items: ScrollingService[];
};

function titleWithoutPeriod(title: string) {
	return title.trim().replace(/\.+$/, "").trimEnd();
}

function Backdrop({
	index,
	progress,
}: {
	index: number;
	progress: MotionValue<number>;
}) {
	const opacity = useTransform(progress, (value) =>
		Math.max(0, 1 - Math.abs(value - index)),
	);
	const backgroundPosition = useTransform(
		progress,
		(value) => `${20 + value * 25}% ${80 - value * 30}%`,
	);

	return (
		<motion.div
			className="services-backdrop"
			data-colour={index % 3}
			style={{ opacity, backgroundPosition }}
		/>
	);
}

function ServiceCard({
	item,
	index,
	progress,
	animated,
	onFocusCard,
}: {
	item: ScrollingService;
	index: number;
	progress: MotionValue<number>;
	animated: boolean;
	onFocusCard: (index: number) => void;
}) {
	const scale = useTransform(progress, (value) =>
		index === 0 && value < 0
			? 1
			: 1 - Math.max(0, Math.min(1, value - index)) * 0.15,
	);
	const imageScale = useTransform(progress, (value) => {
		const travel = Math.max(0, Math.min(1, value - index + 0.5));
		return 1.2 - travel * 0.12;
	});
	const imageY = useTransform(progress, (value) => {
		const travel = Math.max(0, Math.min(1, value - index + 0.5));
		return `${(travel - 0.5) * 8}%`;
	});

	return (
		<div className="services-card-wrap" style={{ zIndex: index + 1 }}>
			<div
				className="services-static-backdrop services-backdrop"
				data-colour={index % 3}
				aria-hidden="true"
			/>
			<motion.article
				className="services-card"
				style={animated ? { scale } : undefined}
			>
				<div className="services-image">
					<motion.img
						src={item.imageSrc}
						alt={item.imageAlt}
						loading="lazy"
						style={animated ? { scale: imageScale, y: imageY } : undefined}
					/>
				</div>
				<div className="services-content">
					<h2>
						{titleWithoutPeriod(item.title)}
						<span className="text-primary">.</span>
					</h2>
					<p>{item.description}</p>
					<a
						className="services-link"
						href={item.href}
						onFocus={() => onFocusCard(index)}
					>
						{item.linkLabel}
					</a>
				</div>
			</motion.article>
		</div>
	);
}

export function ScrollingServices({ items }: ScrollingServicesProps) {
	const sectionRef = useRef<HTMLElement>(null);
	const lastInput = useRef<"keyboard" | "pointer">("keyboard");
	const [animated, setAnimated] = useState(false);
	const [layout, setLayout] = useState({
		cardHeight: 0,
		top: 0,
		gap: 0,
		height: 1,
	});
	const { scrollYProgress } = useScroll({
		target: sectionRef,
		offset: ["start start", "end start"],
	});
	const smoothProgress = useSpring(scrollYProgress, {
		stiffness: 100,
		damping: 30,
		mass: 0.4,
	});
	const cardProgress = useTransform(
		smoothProgress,
		(value) =>
			(value * layout.height - 32 + layout.top) /
			(layout.cardHeight + layout.gap || 1),
	);
	const gradientProgress = useTransform(cardProgress, (value) =>
		Math.max(0, Math.min(items.length - 1, value)),
	);

	useEffect(() => {
		const onPointerDown = () => {
			lastInput.current = "pointer";
		};
		const onKeyDown = () => {
			lastInput.current = "keyboard";
		};
		document.addEventListener("pointerdown", onPointerDown, true);
		document.addEventListener("keydown", onKeyDown, true);

		return () => {
			document.removeEventListener("pointerdown", onPointerDown, true);
			document.removeEventListener("keydown", onKeyDown, true);
		};
	}, []);

	useEffect(() => {
		const section = sectionRef.current;
		if (!section) return;

		const media = window.matchMedia("(prefers-reduced-motion: no-preference)");
		const cards = section.querySelectorAll<HTMLElement>(".services-card");
		const cardGrid = section.querySelector<HTMLElement>(".services-cards");
		if (!cardGrid) return;
		const update = () => {
			const cardHeight = Math.max(
				0,
				...Array.from(cards, (card) => card.offsetHeight),
			);
			const top = Math.max(80, (window.innerHeight - cardHeight) / 2);
			const gap = Number.parseFloat(getComputedStyle(cardGrid).rowGap) || 0;
			const nextLayout = { cardHeight, top, gap, height: section.offsetHeight };
			setLayout((previous) =>
				Object.keys(nextLayout).every(
					(key) =>
						previous[key as keyof typeof previous] ===
						nextLayout[key as keyof typeof nextLayout],
				)
					? previous
					: nextLayout,
			);
			setAnimated(
				media.matches &&
					items.length > 0 &&
					cardHeight <= window.innerHeight - 160,
			);
		};
		const observer = new ResizeObserver(update);
		observer.observe(section);
		for (const card of cards) observer.observe(card);
		media.addEventListener("change", update);
		window.addEventListener("resize", update);
		update();

		return () => {
			observer.disconnect();
			media.removeEventListener("change", update);
			window.removeEventListener("resize", update);
		};
	}, [items.length]);

	const revealCard = (index: number) => {
		const section = sectionRef.current;
		if (!animated || !section || lastInput.current === "pointer") return;

		const start = section.getBoundingClientRect().top + window.scrollY;
		const offset = 32 + index * (layout.cardHeight + layout.gap) - layout.top;
		smoothProgress.jump(Math.max(0, offset / layout.height));
		window.scrollTo({
			top: start + offset,
			behavior: "instant",
		});
	};

	return (
		<section
			ref={sectionRef}
			className={`scrolling-services${animated ? " is-animated" : ""}`}
			aria-label="Services"
			style={
				{
					"--services-card-height": `${layout.cardHeight}px`,
					"--services-sticky-top": `${layout.top}px`,
				} as CSSProperties
			}
		>
			{animated && (
				<div className="services-backdrops" aria-hidden="true">
					<div className="services-gradient-viewport">
						{items.map((item, index) => (
							<Backdrop
								key={`${item.title}-${index}`}
								index={index}
								progress={gradientProgress}
							/>
						))}
					</div>
				</div>
			)}
			<div className="services-cards">
				{items.map((item, index) => (
					<ServiceCard
						key={`${item.title}-${index}`}
						item={item}
						index={index}
						progress={cardProgress}
						animated={animated}
						onFocusCard={revealCard}
					/>
				))}
			</div>
		</section>
	);
}
