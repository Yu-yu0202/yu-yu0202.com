// @ts-check

import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import solidJs from "@astrojs/solid-js";
import simpleCriticalCss from "@gezellig/astro-simple-critical-css";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import { rehypeGithubAlerts } from "rehype-github-alerts";
import rehypeKatex from "rehype-katex";
import remarkMath from "remark-math";
import Icons from "unplugin-icons/vite";

// https://astro.build/config
export default defineConfig({
	site: "https://yu-yu0202.com",
	integrations: [
		solidJs(),
		mdx(),
		sitemap(),
		simpleCriticalCss({
			cache: true,
			beastiesOptions: {
				preload: "swap",
				pruneSource: false,
				reduceInlineStyles: false,
				fonts: false,
				noscriptFallback: true,
			},
		}),
	],

	markdown: {
		processor: unified({
			remarkPlugins: [remarkMath],
			rehypePlugins: [rehypeGithubAlerts, rehypeKatex],
		}),
	},

	vite: {
		plugins: [tailwindcss(), Icons({ compiler: "solid" })],
	},

	fonts: [
		{
			provider: fontProviders.npm({
				remote: false,
			}),
			name: "Gen Interface JP",
			cssVariable: "--font-gen-interface-jp",
			weights: [300],
			styles: ["normal"],
			optimizedFallbacks: false,
			fallbacks: ["sans-serif"],
			options: {
				package: "gen-interface-jp",
				file: "300.css",
			},
		},
		{
			provider: fontProviders.npm({
				remote: false,
			}),
			name: "Gen Interface JP",
			cssVariable: "--font-gen-interface-jp",
			weights: [400],
			styles: ["normal"],
			optimizedFallbacks: false,
			fallbacks: ["sans-serif"],
			options: {
				package: "gen-interface-jp",
				file: "400.css",
			},
		},
		{
			provider: fontProviders.npm({
				remote: false,
			}),
			name: "Gen Interface JP",
			cssVariable: "--font-gen-interface-jp",
			weights: [500],
			styles: ["normal"],
			optimizedFallbacks: false,
			fallbacks: ["sans-serif"],
			options: {
				package: "gen-interface-jp",
				file: "500.css",
			},
		},
		{
			provider: fontProviders.fontsource(),
			name: "Fira Code",
			cssVariable: "--font-fira-code",
			weights: [300, 700],
			styles: ["normal"],
			fallbacks: ["monospace"],
		},
	],

	image: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "skillicons.dev",
				pathname: "/icons",
			},
		],
	},
});
