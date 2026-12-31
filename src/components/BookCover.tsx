import clsx from "clsx";

import type { Book } from "#/lib/books";

interface Props {
	book: Book;
	size?: "sm" | "lg";
	className?: string;
}

const sizes = {
	sm: {
		frame: "p-2",
		author: "text-[0.4rem] tracking-[0.14em]",
		title: "text-[0.58rem]",
		mark: "h-0.5 w-3",
	},
	lg: {
		frame: "p-3",
		author: "text-[0.5rem] tracking-[0.2em]",
		title: "text-[0.8rem]",
		mark: "h-1 w-5",
	},
} as const;

/** A purely decorative cover, drawn with the title and author. */
export function BookCover({ book, size = "lg", className }: Props) {
	const text = sizes[size];

	return (
		<div
			aria-hidden="true"
			className={clsx(
				"relative flex aspect-[2/3] flex-col justify-between overflow-hidden rounded-md bg-linear-to-br text-white shadow-xl shadow-black/25 ring-1 ring-white/15",
				text.frame,
				book.cover,
				className,
			)}
		>
			<span className="absolute inset-y-0 left-0 w-1.5 bg-black/20" />
			<span className="absolute -top-8 -right-8 size-20 rounded-full bg-white/10 blur-md" />
			<span className="absolute -bottom-10 -left-6 size-16 rounded-full bg-black/10 blur-sm" />
			<span
				className={clsx(
					"relative font-medium uppercase text-white/70",
					text.author,
				)}
			>
				{book.author}
			</span>
			<span
				className={clsx(
					"relative font-title leading-tight font-semibold text-balance",
					text.title,
				)}
			>
				{book.title}
			</span>
			<span className={clsx("relative rounded-full bg-white/50", text.mark)} />
		</div>
	);
}
