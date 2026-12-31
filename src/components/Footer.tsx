import InstagramIcon from "#/assets/icons/instagram.svg?react";
import MailIcon from "#/assets/icons/mail.svg?react";
import SpotifyIcon from "#/assets/icons/spotify.svg?react";
import { instagramUrl, siteConfig, spotifyProfileUrl } from "#/lib/site";

const socialAccounts = [
	{
		link: instagramUrl,
		icon: InstagramIcon,
		label: `${siteConfig.name} on Instagram`,
	},
	{
		link: spotifyProfileUrl,
		icon: SpotifyIcon,
		label: `${siteConfig.name} on Spotify`,
	},
	{
		link: `mailto:${siteConfig.email}?subject=Hello from lisaknipfer.com`,
		icon: MailIcon,
		label: `Email ${siteConfig.name}`,
	},
];

export function Footer() {
	return (
		<footer className="-mx-4 mt-20 border-t border-line px-4 py-10 sm:-mx-6 lg:-mx-8">
			<div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
				<div className="flex items-center gap-3">
					<img
						src="/static/images/avatar-sm.jpg"
						width={40}
						height={40}
						alt=""
						className="size-10 rounded-full object-cover ring-1 ring-line"
					/>
					<div>
						<p className="font-title text-sm font-semibold text-fg-highlighted">
							{siteConfig.name}
						</p>
						<p className="text-xs text-fg-muted">
							{siteConfig.role} · {siteConfig.location}
						</p>
					</div>
				</div>
				<div className="flex items-center gap-1">
					{socialAccounts.map(({ link, icon: Icon, label }) => (
						<a
							key={link}
							href={link}
							target="_blank"
							rel="noopener noreferrer"
							aria-label={label}
							className="rounded-full p-2 text-fg-muted transition-colors hover:bg-surface-elevated hover:text-primary"
						>
							<Icon className="size-[18px]" />
						</a>
					))}
				</div>
			</div>
			<p className="mt-8 text-center text-xs text-fg-dimmed sm:text-left">
				© {new Date().getFullYear()} {siteConfig.name}. Made with{" "}
				<span aria-hidden="true" className="text-primary">
					♥
				</span>
				<span className="sr-only">love</span> and a lot of iced coffee.
			</p>
		</footer>
	);
}
