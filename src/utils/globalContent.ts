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
			"My approach to development is focused on creating engaging user experience. From data engineering to frontend interactions, I believe applications should be intuitive to use.",
		imageSrc: developmentImage.src,
		imageAlt: "development image",
		linkLabel: "View Development Projects",
		href: "/portfolio?category=development",
	},
	{
		title: "Design",
		description:
			"Design is more than aesthetics. It's about the ability to communicate your organization's identity effectively. I don't just build logos and brands, I create identities that your audiences love to engage.",
		imageSrc: designImage.src,
		imageAlt: "design image",
		linkLabel: "View Design Projects",
		href: "/portfolio?category=design",
	},
	{
		title: "Photography",
		description:
			"In contrast to Design & Development, Photography allows me to engage the world around me. Changing how a viewer perceives the world around them is my ultimate goal.",
		imageSrc: photographyImage.src,
		imageAlt: "photography image",
		linkLabel: "Visit the Gallery",
		href: "/gallery",
	},
];
