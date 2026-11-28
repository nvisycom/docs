import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";
import starlightLinksValidator from "starlight-links-validator";
import starlightLlmsTxt from "starlight-llms-txt";
import starlightOpenAPI, { openAPISidebarGroups } from "starlight-openapi";
import starlightSidebarTopics from "starlight-sidebar-topics";

// https://astro.build/config
export default defineConfig({
	site: "https://docs.nvisy.com",
	devToolbar: { enabled: false },
	integrations: [
		starlight({
			title: "Nvisy Docs",
			description:
				"Documentation for Nvisy, the open-source multimodal redaction platform.",
			logo: {
				light: "./src/assets/logo-light.svg",
				dark: "./src/assets/logo-dark.svg",
				alt: "Nvisy",
				replacesTitle: true,
			},
			favicon: "/favicon.svg",
			head: [
				{
					tag: "link",
					attrs: { rel: "icon", href: "/favicon.ico", sizes: "32x32" },
				},
				// Preload the faces every page paints with, as nvisy.com does.
				...["inter-latin", "geist-latin"].map((font) => ({
					tag: "link" as const,
					attrs: {
						rel: "preload",
						href: `/fonts/${font}.woff2`,
						as: "font",
						type: "font/woff2",
						crossorigin: "",
					},
				})),
			],
			social: [
				{
					icon: "github",
					label: "GitHub",
					href: "https://github.com/nvisycom",
				},
				{
					icon: "linkedin",
					label: "LinkedIn",
					href: "https://linkedin.com/company/nvisy",
				},
			],
			editLink: { baseUrl: "https://github.com/nvisycom/docs/edit/main/" },
			lastUpdated: true,
			customCss: ["./src/styles/fonts.css", "./src/styles/theme.css"],
			components: {
				Header: "./src/components/overrides/Header.astro",
				PageTitle: "./src/components/overrides/PageTitle.astro",
				Sidebar: "./src/components/overrides/Sidebar.astro",
				ThemeSelect: "./src/components/overrides/ThemeSelect.astro",
			},
			// The same code themes as nvisy.com's prose.
			expressiveCode: {
				themes: ["aurora-x", "catppuccin-latte"],
				// Plain blocks, as on Linear: no terminal title bar on shell code.
				defaultProps: { frame: "code" },
				styleOverrides: {
					borderRadius: "0.5rem",
					codeFontFamily: "var(--sl-font-mono)",
					uiFontFamily: "var(--sl-font)",
				},
			},
			plugins: [
				starlightOpenAPI([
					{
						base: "api-reference/endpoints",
						schema: "./openapi.json",
						sidebar: {
							label: "Endpoints",
							collapsed: false,
							operations: { badges: true },
						},
						// curl and fetch are the plugin's defaults; Rust matches the Rust SDK.
						snippets: {
							operation: {
								clients: {
									shell: ["curl"],
									javascript: ["fetch"],
									rust: ["reqwest"],
								},
							},
						},
					},
				]),
				// Topic icons are Lucide names, drawn by the Sidebar override.
				starlightSidebarTopics(
					[
						{
							label: "Docs",
							link: "/",
							icon: "book-open",
							items: [
								{ label: "Overview", items: ["", "quickstart", "faq"] },
								{
									label: "Features",
									items: [
										"features/redaction-workflow",
										"features/ai-detection",
										"features/supported-formats",
										"features/audit-trails",
										"features/integrations",
									],
								},
								{
									label: "Cloud",
									items: [
										"deployment/cloud/authentication",
										"deployment/cloud/getting-started",
									],
								},
								{
									label: "On-Premise",
									items: [
										"deployment/on-premise/requirements",
										"deployment/on-premise/installation",
										"deployment/on-premise/getting-started",
									],
								},
							],
						},
						{
							id: "api",
							label: "API Reference",
							link: "/api-reference/introduction/",
							icon: "braces",
							items: [
								{
									label: "API Reference",
									items: ["api-reference/introduction"],
								},
								...openAPISidebarGroups,
							],
						},
						{
							label: "SDKs",
							link: "/sdks/typescript/quickstart/",
							icon: "package",
							items: [
								{
									label: "TypeScript",
									items: [
										"sdks/typescript/quickstart",
										"sdks/typescript/api-reference",
										"sdks/typescript/examples",
									],
								},
								{
									label: "Python",
									items: [
										"sdks/python/quickstart",
										"sdks/python/api-reference",
										"sdks/python/examples",
									],
								},
								{
									label: "Rust",
									items: [
										"sdks/rust/quickstart",
										"sdks/rust/api-reference",
										"sdks/rust/examples",
									],
								},
							],
						},
					],
					{
						// starlight-openapi's overview and tag pages have no sidebar entries.
						topics: {
							api: [
								"/api-reference/endpoints",
								"/api-reference/endpoints/**/*",
							],
						},
					},
				),
				starlightLlmsTxt({
					projectName: "Nvisy",
					description:
						"Nvisy is an open-source multimodal redaction platform that detects and removes sensitive information across documents, images, and audio.",
				}),
				starlightLinksValidator({
					errorOnLocalLinks: false,
					components: [["Card", "href"]],
				}),
			],
		}),
	],
});
