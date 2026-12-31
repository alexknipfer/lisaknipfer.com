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
		<div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
			<div>
				{eyebrow && (
					<p className="mb-1.5 text-[0.68rem] font-medium tracking-[0.18em] text-primary uppercase">
						{eyebrow}
					</p>
				)}
				<Heading level="h2" id={id}>
					{title}
				</Heading>
				{description && (
					<p className="mt-1.5 max-w-md text-sm text-balance text-fg-muted">
						{description}
					</p>
				)}
			</div>
			{action && <div className="text-sm">{action}</div>}
		</div>
	);
}
