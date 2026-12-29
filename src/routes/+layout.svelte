<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	function getSystemScheme(): 'dark' | 'light' {
		if (typeof window === 'undefined') return 'dark';
		return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
	}

	function getRenderedScheme(): 'dark' | 'light' {
		if (typeof document === 'undefined') return 'dark';
		const content = document.querySelector('meta[name="color-scheme"]')?.getAttribute('content');
		if (content === 'light' || content === 'dark') return content;
		return getSystemScheme();
	}

	let theme = $state<'dark' | 'light'>(getRenderedScheme());

	function applyMeta(value: 'light dark' | 'light' | 'dark') {
		const meta = document.querySelector('meta[name="color-scheme"]');
		if (meta) meta.setAttribute('content', value);
		theme = value === 'light dark' ? getSystemScheme() : value;
	}

	function toggleTheme() {
		const target = getRenderedScheme() === 'dark' ? 'light' : 'dark';
		const system = getSystemScheme();
		if (target === system) {
			try {
				localStorage.removeItem('color-scheme');
			} catch {}
			applyMeta('light dark');
		} else {
			try {
				localStorage.setItem('color-scheme', target);
			} catch {}
			applyMeta(target);
		}
	}

	$effect(() => {
		const onStorage = (event: StorageEvent) => {
			if (event.key !== 'color-scheme') return;
			const next =
				event.newValue === 'light' || event.newValue === 'dark' ? event.newValue : 'light dark';
			applyMeta(next);
		};
		window.addEventListener('storage', onStorage);
		return () => window.removeEventListener('storage', onStorage);
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<a class="skip-link" href="#main-content">Skip to content</a>

<header class="site-header">
	<nav class="nav-inner" aria-label="Primary">
		<a class="brand" href="/" aria-label="Agnan Primahardika — Home">
			<svg class="brand-logo" width="28" height="28" viewBox="0 0 32 32" fill="none" aria-hidden="true">
				<rect width="32" height="32" rx="8" class="logo-bg" />
				<g class="logo-frame" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
					<path d="M6.5 10.5V6.5H10.5" />
					<path d="M21.5 6.5H25.5V10.5" />
					<path d="M6.5 21.5V25.5H10.5" />
					<path d="M21.5 25.5H25.5V21.5" />
				</g>
				<path class="logo-glyph" d="M10.75 22.25L16 9.75L21.25 22.25" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" />
				<circle class="logo-dot" cx="16" cy="18.25" r="1.75" />
			</svg>
			<span class="brand-name">Agnan</span>
		</a>
		<div class="nav-right">
			<ul class="nav-links">
				<li><a href="/#work">Work</a></li>
				<li><a href="/#projects">Projects</a></li>
				<li><a href="/#contact">Contact</a></li>
			</ul>
			<button
				type="button"
				class="theme-toggle"
				onclick={toggleTheme}
				aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
			>
				<svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<circle cx="12" cy="12" r="4" />
					<path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
				</svg>
				<svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
				</svg>
			</button>
		</div>
	</nav>
</header>

<main id="main-content" class="site-main">
	{@render children()}
</main>

<style>
	:global(:root) {
		color-scheme: light dark;
		--bg: light-dark(oklch(0.975 0.008 82), oklch(0.155 0.008 55));
		--bg-elevated: light-dark(oklch(0.992 0.004 82), oklch(0.195 0.009 55));
		--bg-subtle: light-dark(oklch(0.942 0.011 80), oklch(0.24 0.01 55));
		--border: light-dark(oklch(0.885 0.013 78), oklch(0.285 0.011 55));
		--border-strong: light-dark(oklch(0.8 0.015 76), oklch(0.365 0.012 55));
		--text: light-dark(oklch(0.19 0.012 50), oklch(0.935 0.008 78));
		--text-muted: light-dark(oklch(0.45 0.014 55), oklch(0.71 0.012 72));
		--accent: light-dark(oklch(0.5 0.145 34), oklch(0.7 0.135 36));
		--accent-fg: light-dark(oklch(0.99 0.004 82), oklch(0.15 0.01 45));
		--accent-soft: light-dark(oklch(0.5 0.145 34 / 0.11), oklch(0.7 0.135 36 / 0.15));
		--accent-secondary: light-dark(oklch(0.47 0.085 154), oklch(0.7 0.09 154));
		--accent-secondary-soft: light-dark(oklch(0.47 0.085 154 / 0.14), oklch(0.7 0.09 154 / 0.16));
		--font-display: 'Instrument Serif', Georgia, serif;
		--font-sans: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
		--font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
		--max-width: 58rem;
		--radius: 12px;
	}

	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) {
		color-scheme: dark;
	}

	:global(:root:has(> head > meta[name='color-scheme'][content='light'])) {
		color-scheme: light;
	}

	:global(*, *::before, *::after) {
		box-sizing: border-box;
	}

	:global(html) {
		scroll-behavior: smooth;
		background-color: var(--bg);
		color: var(--text);
		font-family: var(--font-sans);
		line-height: 1.6;
		-webkit-font-smoothing: antialiased;
	}

	:global(body) {
		margin: 0;
		min-height: 100dvh;
		background-color: var(--bg);
		color: var(--text);
		caret-color: var(--accent);
		font-variant-numeric: tabular-nums;
		transition: background-color 180ms ease, color 180ms ease;
	}

	:global(::selection) {
		background: var(--accent-soft);
		color: var(--text);
	}

	:global(a) {
		text-underline-offset: 0.22em;
	}

	@media (prefers-reduced-motion: reduce) {
		:global(html) {
			scroll-behavior: auto;
		}
		:global(*, *::before, *::after) {
			animation-duration: 0.01ms !important;
			animation-iteration-count: 1 !important;
			scroll-behavior: auto !important;
		}
	}

	.icon-sun {
		display: none;
	}
	.icon-moon {
		display: block;
	}

	@media (prefers-color-scheme: dark) {
		.icon-sun {
			display: block;
		}
		.icon-moon {
			display: none;
		}
	}

	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .icon-sun {
		display: block;
	}
	:global(:root:has(> head > meta[name='color-scheme'][content='dark'])) .icon-moon {
		display: none;
	}
	:global(:root:has(> head > meta[name='color-scheme'][content='light'])) .icon-sun {
		display: none;
	}
	:global(:root:has(> head > meta[name='color-scheme'][content='light'])) .icon-moon {
		display: block;
	}

	:global(a) {
		color: inherit;
	}

	:global(:focus-visible) {
		outline: 2px solid var(--accent);
		outline-offset: 3px;
		border-radius: 4px;
	}

	.skip-link {
		position: absolute;
		left: 1rem;
		top: -4rem;
		z-index: 100;
		padding: 0.5rem 0.9rem;
		background: var(--accent);
		color: var(--accent-fg);
		font-weight: 600;
		text-decoration: none;
		border-radius: 6px;
		transition: top 120ms ease;
	}

	.skip-link:focus {
		top: 1rem;
	}

	.site-header {
		position: sticky;
		top: 0;
		z-index: 20;
		backdrop-filter: blur(12px);
		background-color: color-mix(in srgb, var(--bg) 82%, transparent);
		border-bottom: 1px solid var(--border);
	}

	.nav-inner {
		max-width: var(--max-width);
		margin: 0 auto;
		padding: 0.9rem 1.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		text-decoration: none;
		color: var(--text);
	}

	.brand-logo {
		display: block;
		flex-shrink: 0;
		transition: transform 140ms ease, filter 140ms ease;
	}

	.logo-bg {
		fill: var(--accent);
	}

	.logo-frame {
		stroke: var(--accent-fg);
		opacity: 0.52;
	}

	.logo-glyph {
		stroke: var(--accent-fg);
	}

	.logo-dot {
		fill: var(--accent-fg);
	}

	.brand-name {
		font-family: var(--font-display);
		font-size: 1.35rem;
		font-weight: 400;
		letter-spacing: -0.01em;
		line-height: 1;
	}

	.brand:hover .brand-logo {
		filter: brightness(1.08);
		transform: translateY(-1px);
	}

	.brand:hover .brand-name {
		color: var(--accent);
	}

	.nav-right {
		display: flex;
		align-items: center;
		gap: 1.25rem;
	}

	.nav-links {
		display: flex;
		align-items: center;
		gap: 1.25rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.nav-links a {
		font-size: 0.9rem;
		color: var(--text-muted);
		text-decoration: none;
		transition: color 140ms ease;
	}

	.nav-links a:hover {
		color: var(--text);
	}

	.theme-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.1rem;
		height: 2.1rem;
		border-radius: 8px;
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		color: var(--text-muted);
		cursor: pointer;
		transition: border-color 140ms ease, color 140ms ease;
	}

	.theme-toggle:hover {
		border-color: var(--border-strong);
		color: var(--accent);
	}

	.site-main {
		max-width: var(--max-width);
		margin: 0 auto;
		padding: 0 1.5rem 5rem;
	}

	@media (max-width: 520px) {
		.nav-inner {
			padding: 0.8rem 1rem;
		}

		.nav-right {
			gap: 0.8rem;
		}

		.nav-links {
			gap: 0.85rem;
		}

		.site-main {
			padding: 0 1rem 4rem;
		}
	}
	@media (pointer: coarse) {
		.theme-toggle {
			width: 2.75rem;
			height: 2.75rem;
		}

		.nav-links a {
			display: inline-flex;
			align-items: center;
			min-height: 2.75rem;
			padding: 0 0.25rem;
		}
	}
</style>
