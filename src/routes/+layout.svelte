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
		<a class="brand" href="/">apr.my.id</a>
		<div class="nav-right">
			<ul class="nav-links">
				<li><a href="#work">Work</a></li>
				<li><a href="#projects">Projects</a></li>
				<li class="nav-hide-sm"><a href="#about">About</a></li>
				<li class="nav-hide-sm"><a href="#contact">Contact</a></li>
			</ul>
			<button
				type="button"
				class="theme-toggle"
				onclick={toggleTheme}
				aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
				aria-pressed={theme === 'light'}
			>
				{#if theme === 'dark'}
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
					</svg>
				{:else}
					<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{/if}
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
		--bg: light-dark(#faf9f6, #0c0e11);
		--bg-elevated: light-dark(#ffffff, #13171d);
		--bg-subtle: light-dark(#f1efe9, #1a2028);
		--border: light-dark(#e4e1d8, #252c36);
		--border-strong: light-dark(#cfc9bc, #343e4c);
		--text: light-dark(#15181c, #edf0f5);
		--text-muted: light-dark(#57606f, #98a2b3);
		--accent: light-dark(#b45309, #f59e0b);
		--accent-fg: light-dark(#ffffff, #0c0e11);
		--accent-soft: light-dark(rgba(180, 83, 9, 0.1), rgba(245, 158, 11, 0.14));
		--accent-secondary: light-dark(#0f766e, #2dd4bf);
		--accent-secondary-soft: light-dark(rgba(15, 118, 110, 0.1), rgba(45, 212, 191, 0.12));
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
			transition-duration: 0.01ms !important;
			animation-duration: 0.01ms !important;
		}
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
		color: #0c0e11;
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
		font-family: var(--font-mono);
		font-size: 0.95rem;
		font-weight: 500;
		text-decoration: none;
		letter-spacing: -0.02em;
	}

	.brand:hover {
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
	@media (max-width: 540px) {
		.nav-hide-sm {
			display: none;
		}
	}
</style>
