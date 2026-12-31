import clsx from "clsx";

interface Props {
	level: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
	id?: string;
	className?: string;
	children: React.ReactNode;
}

export function Heading({ level, id, children, className }: Props) {
	const Tag = level;

	return (
		<Tag
			id={id}
			className={clsx("text-pretty text-fg-highlighted", className, {
				"text-4xl font-semibold sm:text-5xl lg:text-6xl": level === "h1",
				"text-2xl font-semibold tracking-tight sm:text-3xl": level === "h2",
				"text-lg font-semibold": level === "h3",
				"text-base font-semibold": level === "h4",
			})}
		>
			{children}
		</Tag>
	);
}
