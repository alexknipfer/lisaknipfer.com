export interface Book {
	title: string;
	author: string;
	pages: number;
	/** Tailwind gradient stop classes for the decorative cover. */
	cover: string;
}

export interface CurrentBook extends Book {
	progress: number;
	currentPage: number;
	note: string;
}

// Mock reading list — swap in Lisa's real shelf later.
export const currentlyReading: CurrentBook = {
	title: "The Seven Husbands of Evelyn Hugo",
	author: "Taylor Jenkins Reid",
	pages: 389,
	currentPage: 265,
	progress: 68,
	cover: "from-[#6d1f3d] via-[#a63a63] to-[#e79ab5]",
	note: "I did not expect to become this emotionally invested. Please do not talk to me until I finish.",
};

export const upNext: Book[] = [
	{
		title: "Fourth Wing",
		author: "Rebecca Yarros",
		pages: 528,
		cover: "from-[#171b3a] via-[#3b2a70] to-[#7c5cc4]",
	},
	{
		title: "The Song of Achilles",
		author: "Madeline Miller",
		pages: 416,
		cover: "from-[#123c3a] via-[#1f6b63] to-[#b7e4d8]",
	},
];
