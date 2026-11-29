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
						base: "developers/api-reference",
						schema: "./openapi.json",
						sidebar: {
							label: "API Reference",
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
								{
									label: "Get started",
									items: ["", "quickstart", "concepts"],
								},
								{
									label: "Workspaces",
									items: [
										"workspaces/create",
										"workspaces/members",
										"workspaces/settings",
									],
								},
								{
									label: "Documents",
									items: [
										"documents/upload",
										"documents/formats",
										"documents/import-export",
									],
								},
								{
									label: "Detect and redact",
									items: [
										"redaction/detect",
										"redaction/findings",
										"redaction/redact",
									],
								},
								{
									label: "Policies",
									items: ["policies", "policies/templates", "policies/build"],
								},
								{ label: "Reviews", items: ["reviews"] },
								{
									label: "More",
									items: [
										"more/integrations",
										"more/activity",
										"more/notifications",
										"more/account",
										"more/desktop",
									],
								},
							],
						},
						{
							id: "developers",
							label: "Developers",
							link: "/developers/",
							icon: "code",
							items: [
								{
									label: "Get started",
									items: ["developers", "developers/quickstart"],
								},
								{
									label: "Guides",
									items: [
										"developers/guides/detections",
										"developers/guides/edits-and-redactions",
										"developers/guides/reviews",
										"developers/guides/policies",
										"developers/guides/webhooks",
										"developers/guides/idempotency",
									],
								},
								{
									label: "SDKs",
									items: [
										"developers/sdks/typescript",
										"developers/sdks/python",
										"developers/sdks/rust",
									],
								},
								...openAPISidebarGroups,
							],
						},
						{
							label: "Self-hosting",
							link: "/self-hosting/",
							icon: "server",
							items: [
								{
									label: "Get started",
									items: [
										"self-hosting",
										"self-hosting/requirements",
										"self-hosting/install",
										"self-hosting/configuration",
									],
								},
								{
									label: "Features",
									items: [
										"self-hosting/engine",
										"self-hosting/sign-in",
										"self-hosting/cloud-drives",
									],
								},
								{
									label: "Run",
									items: ["self-hosting/operations", "self-hosting/desktop"],
								},
							],
						},
					],
					{
						// starlight-openapi's overview and tag pages have no sidebar entries.
						topics: {
							developers: [
								"/developers/api-reference",
								"/developers/api-reference/**/*",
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
					// Generated by starlight-openapi, which the validator cannot see;
					// `make check` confirms these exist after the build.
					exclude: [
						"/developers/api-reference/",
						"/developers/api-reference/**/*",
					],
				}),
			],
		}),
	],
});
