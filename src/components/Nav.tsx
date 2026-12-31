import { Link } from "@tanstack/react-router";
import clsx from "clsx";
import { useEffect, useState } from "react";

import { MenuIcon } from "#/components/MenuIcon";
import { ThemeSwitchButton } from "#/components/ThemeSwitchButton";
import { navItems, siteConfig } from "#/lib/site";
import { useDisclosure } from "#/lib/useDisclosure";

const SCROLL_THRESHOLD = 20;

function useScrollY() {
	const [scrollY, setScrollY] = useState(0);

	useEffect(() => {
		const onScroll = () => setScrollY(window.scrollY);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	return scrollY;
}

function Logo({ withName = false }: { withName?: boolean }) {
	return (
		<Link
			to="/"
			aria-label={`${siteConfig.name} home`}
			className="group flex shrink-0 items-center gap-2.5"
		>
			<img
				src="/static/images/avatar-sm.jpg"
				width={32}
				height={32}
				alt=""
				className="size-8 rounded-full object-cover ring-1 ring-primary/40 transition-transform duration-300 group-hover:rotate-6"
			/>
			{withName && (
				<span className="hidden font-title text-sm font-semibold text-fg-highlighted sm:block">
					{siteConfig.name}
				</span>
			)}
		</Link>
	);
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
	return (
		<>
			{navItems.map(({ to, hash, name }) => (
				<Link
					key={name}
					to={to}
					hash={hash}
					onClick={onNavigate}
					className="block rounded-full px-2.5 py-1.5 text-sm font-medium text-fg-muted transition-colors duration-300 hover:bg-surface-elevated hover:text-fg-highlighted"
				>
					{name}
				</Link>
			))}
		</>
	);
}

export function Nav() {
	const scrollY = useScrollY();
	const isScrolled = scrollY > SCROLL_THRESHOLD;
	const offset =
		scrollY >= SCROLL_THRESHOLD ? 0 : 8 * (1 - scrollY / SCROLL_THRESHOLD);

	return (
		<>
			<div
				className="fixed inset-x-0 top-0 z-50 hidden will-change-transform md:block"
				style={{ transform: `translateY(${offset}px)` }}
			>
				<nav
					aria-label="Main"
					className={clsx("relative", isScrolled ? "p-0" : "px-2 py-4")}
				>
					<div
						className={clsx(
							"relative mx-auto border border-line transition-all duration-500 backface-hidden",
							isScrolled
								? "max-w-4xl rounded-b-xl bg-surface/70 px-4 py-3 shadow-xl shadow-black/5 backdrop-blur-md"
								: "max-w-xl rounded-full bg-surface/60 px-3 py-2 backdrop-blur-sm",
						)}
					>
						<div className="flex items-center justify-between">
							<Logo withName />
							<ul className="flex items-center gap-0.5">
								<NavLinks />
							</ul>
							<ThemeSwitchButton />
						</div>
					</div>
				</nav>
			</div>
			<MobileNav />
		</>
	);
}

function MobileNav() {
	const { onToggle, onClose, isOpen } = useDisclosure();

	return (
		<div className="fixed inset-x-0 top-0 z-50 border-b border-line bg-surface/80 backdrop-blur-md md:hidden">
			<nav aria-label="Main" className="px-4">
				<div className="flex h-14 items-center justify-between">
					<Logo />
					<div className="flex items-center gap-1">
						<ThemeSwitchButton />
						<button
							type="button"
							aria-label={
								isOpen ? "Close navigation menu" : "Open navigation menu"
							}
							aria-expanded={isOpen}
							aria-controls="mobile-menu"
							onClick={onToggle}
							className="rounded-full p-1.5 text-fg transition-colors hover:bg-surface-elevated"
						>
							<MenuIcon isOpen={isOpen} />
						</button>
					</div>
				</div>
				<ul
					id="mobile-menu"
					inert={!isOpen}
					className={clsx(
						"overflow-hidden transition-[max-height] duration-300 ease-in-out",
						isOpen ? "max-h-75" : "max-h-0",
					)}
				>
					{navItems.map(({ to, hash, name }, index) => (
						<li
							key={name}
							className={clsx(
								"transition duration-300 ease-out",
								isOpen
									? "translate-y-0 opacity-100"
									: "-translate-y-2.5 opacity-0",
							)}
							style={{ transitionDelay: isOpen ? `${index * 0.05}s` : "0s" }}
						>
							<Link
								to={to}
								hash={hash}
								onClick={onClose}
								className="block py-2.5 text-sm font-medium text-fg-muted transition-colors hover:text-fg-highlighted"
							>
								{name}
							</Link>
						</li>
					))}
					<li aria-hidden="true" className="h-2" />
				</ul>
			</nav>
		</div>
	);
}
