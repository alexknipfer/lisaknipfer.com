import { BookCover } from "#/components/BookCover";
import { SectionHeader } from "#/components/SectionHeader";
import { currentlyReading, upNext } from "#/lib/books";

export function CurrentlyReading() {
	return (
		<section
			id="reading"
			aria-labelledby="reading-title"
			className="border-t border-line-accented pt-12 sm:pt-16"
		>
			<SectionHeader
				id="reading-title"
				eyebrow="On my nightstand"
				title="Currently reading"
				description="There is always a book (or three) in progress. Here is what has my attention right now."
			/>

			<div className="mt-6 grid gap-4 lg:grid-cols-[1.55fr_1fr]">
				<article className="rounded-2xl border border-line bg-surface-elevated/40 p-4 sm:p-5">
					<div className="flex flex-col gap-4 sm:flex-row sm:gap-5">
						<BookCover
							book={currentlyReading}
							className="w-28 shrink-0 sm:w-36"
						/>
						<div className="min-w-0">
							<span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-[0.68rem] font-medium tracking-[0.14em] text-primary uppercase">
								<span className="size-1.5 rounded-full bg-primary" />
								Currently reading
							</span>
							<h3 className="mt-2 font-title text-xl font-semibold text-balance text-fg-highlighted sm:text-2xl">
								{currentlyReading.title}
							</h3>
							<p className="mt-1 text-sm text-fg-muted">
								by {currentlyReading.author}
							</p>
							<p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
								&ldquo;{currentlyReading.note}&rdquo;
							</p>

							<div className="mt-4">
								<div className="flex items-center justify-between text-xs text-fg-muted">
									<span>
										Page {currentlyReading.currentPage} of{" "}
										{currentlyReading.pages}
									</span>
									<span className="font-medium text-fg-highlighted">
										{currentlyReading.progress}%
									</span>
								</div>
								<div
									role="progressbar"
									aria-label={`Reading progress for ${currentlyReading.title}`}
									aria-valuemin={0}
									aria-valuemax={100}
									aria-valuenow={currentlyReading.progress}
									className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"
								>
									<div
										className="h-full rounded-full bg-linear-to-r from-primary to-secondary"
										style={{ width: `${currentlyReading.progress}%` }}
									/>
								</div>
							</div>
						</div>
					</div>
				</article>

				<aside className="flex flex-col rounded-2xl border border-line bg-surface-elevated/40 p-4 sm:p-5">
					<p className="text-[0.68rem] font-medium tracking-[0.18em] text-fg-dimmed uppercase">
						Up next
					</p>
					<ul className="mt-3 flex flex-col gap-3">
						{upNext.map((book) => (
							<li key={book.title} className="flex items-center gap-3">
								<BookCover book={book} size="sm" className="w-14 shrink-0" />
								<div className="min-w-0">
									<p className="truncate text-sm font-medium text-fg-highlighted">
										{book.title}
									</p>
									<p className="truncate text-xs text-fg-muted">
										{book.author}
									</p>
									<p className="mt-0.5 text-[0.68rem] text-fg-dimmed">
										{book.pages} pages
									</p>
								</div>
							</li>
						))}
					</ul>
					<p className="mt-auto border-t border-line pt-3 text-xs leading-relaxed text-fg-muted">
						Always taking recommendations — especially anything with a little
						romance and a lot of pining.
					</p>
				</aside>
			</div>
		</section>
	);
}
