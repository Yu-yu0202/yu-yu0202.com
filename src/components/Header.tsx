import "@/styles/Header.css";
import { createSignal, onCleanup, onMount } from "solid-js";
import ThemeSwitcher from "@/components/ThemeSwitcher";

export default function Header() {
	const [collapsed, setCollapsed] = createSignal(false);

	onMount(() => {
		let previousY = Math.max(window.scrollY, 0);
		let accumulated = 0;

		const handleScroll = () => {
			const currentY = Math.max(window.scrollY, 0);
			const delta = currentY - previousY;

			previousY = currentY;

			if (Math.sign(delta) !== Math.sign(accumulated)) {
				accumulated = 0;
			}

			accumulated += delta;

			if (currentY <= 48 || accumulated <= -12) {
				setCollapsed(false);
				accumulated = 0;
			} else if (accumulated >= 12) {
				setCollapsed(true);
				accumulated = 0;
			}
		};

		window.addEventListener("scroll", handleScroll, { passive: true });

		onCleanup(() => {
			window.removeEventListener("scroll", handleScroll);
		});
	});

	return (
		<>
			<header class="sticky top-0 z-10 bg-surface/90 backdrop-blur-md">
				<div
					class="flex items-center justify-between px-4 pt-3 sm:px-8"
					classList={{ "pb-2": collapsed(), "pb-0": !collapsed() }}
				>
					<a href="/" class="text-2xl font-medium sm:text-3xl">
						ゆーゆーのお部屋
					</a>

					<ThemeSwitcher />
				</div>

				<div
					class="absolute inset-x-0 top-full grid border-b border-border bg-surface/90 backdrop-blur-md transition-[grid-template-rows] duration-200 ease-out focus-within:grid-rows-[1fr] motion-reduce:transition-none"
					classList={{
						"grid-rows-[0fr]": collapsed(),
						"grid-rows-[1fr]": !collapsed(),
					}}
				>
					<div class="min-h-0 overflow-hidden">
						<nav class="flex h-12 items-center justify-center gap-8 px-4 text-sm font-light tracking-wide text-(--gray-12) sm:gap-4 sm:text-base">
							<a
								href="/blog"
								class="nav-link nav-link-blog inline-block relative py-1 text-(--gray-12) no-underline transition-colors"
							>
								Blog
							</a>

							<SeparatorBar />

							<a
								href="/services"
								class="nav-link nav-link-services inline-block relative py-1 text-(--gray-12) no-underline transition-colors"
							>
								Services
							</a>

							<SeparatorBar />

							<a
								href="/contact"
								class="nav-link nav-link-contact inline-block relative py-1 text-(--gray-12) no-underline transition-colors"
							>
								Contact
							</a>
						</nav>
					</div>
				</div>
			</header>

			<div class="h-12 shrink-0" aria-hidden="true" />
		</>
	);
}

function SeparatorBar() {
	return (
		<span aria-hidden="true" class="hidden items-center px-1 sm:inline-flex">
			<svg
				width="2"
				height="20"
				viewBox="0 0 2 20"
				fill="none"
				xmlns="http://www.w3.org/2000/svg"
				class="text-(--gray-a8)"
			>
				<title>Separator Bar</title>
				<rect x="0" y="0" width="2" height="20" rx="1" fill="currentColor" />
			</svg>
		</span>
	);
}
