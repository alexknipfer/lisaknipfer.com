import { Heading } from "#/components/Heading";

interface Props {
	id?: string;
	eyebrow?: string;
	title: string;
	description?: React.ReactNode;
	action?: React.ReactNode;
}

export function SectionHeader({
	id,
	eyebrow,
	title,
	description,
	action,
}: Props) {
	return (
		<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
			<div>
				{eyebrow && (
					<p className="mb-2 flex items-center gap-2 text-[0.68rem] font-medium tracking-[0.22em] text-primary uppercase">
						<span aria-hidden="true">✦</span>
						{eyebrow}
					</p>
				)}
				<Heading level="h2" id={id}>
					{title}
				</Heading>
				{description && (
					<p className="mt-2 max-w-md text-sm text-balance text-fg-muted">
						{description}
					</p>
				)}
			</div>
			{action && <div className="text-sm">{action}</div>}
		</div>
	);
}
