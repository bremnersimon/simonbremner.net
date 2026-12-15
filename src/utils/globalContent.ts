import designImage from "@/assets/payorsight-home.svg";
import developmentImage from "@/assets/pe-home.png";
import photographyImage from "@/assets/photography-home.jpg";

export const title = "Simon Bremner";

export const tagline =
	"A multidisciplinary creative focused on crafting engaging user experiences";

export type NavigationLinkProps = {
	title: string;
	href: string;
};

export const navigationLinks: NavigationLinkProps[] = [
	{
		title: "Home",
		href: "/",
	},
	{
		title: "Portfolio",
		href: "/portfolio",
	},
	{
		title: "Gallery",
		href: "/gallery",
	},
	{
		title: "About",
		href: "/about",
	},
];

export const services = [
	{
		title: "Development",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
		imageSrc: developmentImage.src,
		imageAlt: "development image",
		linkLabel: "View Portfolio",
		href: "/portfolio?category=development",
	},
	{
		title: "Design",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
		imageSrc: designImage.src,
		imageAlt: "design image",
		linkLabel: "View Portfolio",
		href: "/portfolio?category=design",
	},
	{
		title: "Photography",
		description:
			"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
		imageSrc: photographyImage.src,
		imageAlt: "photography image",
		linkLabel: "View Gallery",
		href: "/gallery",
	},
];
