import { ToggleButton } from "@kobalte/core/toggle-button";
import { createSignal, onCleanup, onMount } from "solid-js";
import MoonIcon from "~icons/radix-icons/moon";
import SunIcon from "~icons/radix-icons/sun";

export default function ThemeSwitcher() {
	const [dark, setDark] = createSignal(false);
	let transitionTimeout: number | undefined;

	const finishTransition = () => {
		window.clearTimeout(transitionTimeout);
		document.documentElement.classList.remove("theme-transition");
	};

	onMount(() => {
		setDark(document.documentElement.classList.contains("dark"));
		onCleanup(finishTransition);
	});

	const changeTheme = (value: boolean) => {
		const root = document.documentElement;
		root.classList.add("theme-transition");
		window.clearTimeout(transitionTimeout);
		transitionTimeout = window.setTimeout(finishTransition, 250);

		setDark(value);

		root.classList.toggle("dark", value);
		root.classList.toggle("light", !value);

		try {
			localStorage.setItem("theme", value ? "dark" : "light");
		} catch {}
	};

	return (
		<ToggleButton
			aria-label={dark() ? "ライトモードにする" : "ダークモードにする"}
			pressed={dark()}
			onChange={changeTheme}
			class="inline-flex items-center justify-center rounded-md border border-border-interactive px-3 py-2 text-sm font-medium bg-surface text-foreground hover:bg-muted-hover data-pressed:bg-accent-subtle data-pressed:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-ring transition-colors"
		>
			{dark() ? <MoonIcon /> : <SunIcon />}
		</ToggleButton>
	);
}
