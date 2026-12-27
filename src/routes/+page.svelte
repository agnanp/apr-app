<script lang="ts">
	import {
		LANGUAGES,
		LANGUAGE_COLORS,
		projects,
		type LanguageFilter
	} from '#lib';

	let selectedLanguage = $state<LanguageFilter>('All');

	const filteredProjects = $derived(
		selectedLanguage === 'All'
			? projects
			: projects.filter((project) => project.language === selectedLanguage)
	);

	const focusAreas = [
		{
			title: 'Desktop & Systems',
			summary:
				'Native-feeling cross-platform desktop apps, Linux input/display tooling, and low-latency remote workflows.',
			stack: ['Rust', 'Tauri v2', 'Linux evdev / Wayland', 'WebRTC']
		},
		{
			title: 'Developer Tooling',
			summary:
				'MCP servers, static analyzers, CLIs, and editor integrations that shorten feedback loops.',
			stack: ['TypeScript', 'Python', 'MCP', 'CLI']
		},
		{
			title: 'Web & Edge',
			summary:
				'Fast, minimal web applications with clean reactivity and zero unnecessary runtime weight.',
			stack: ['Svelte 5', 'SvelteKit', 'Cloudflare Workers']
		}
	];

	const year = new Date().getFullYear();
</script>

<section class="hero" aria-labelledby="hero-heading">
	<h1 id="hero-heading">Agnan Primahardika</h1>
	<p class="tagline">
		Software engineer building desktop apps, Linux tools, and developer tooling.
	</p>

	<div class="hero-meta">
		<span class="status-dot" aria-hidden="true"></span>
		<span>Yogyakarta, ID</span>
	</div>

	<div class="hero-actions">
		<a class="btn btn-primary" href="#projects">View Projects</a>
		<a
			class="btn btn-secondary"
			href="https://github.com/agnanp"
			target="_blank"
			rel="noopener noreferrer"
		>
			GitHub
			<svg class="icon-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
				<path d="M7 17 17 7" />
				<path d="M7 7h10v10" />
			</svg>
		</a>
	</div>
</section>

<section id="projects" class="section" aria-labelledby="projects-heading">
	<div class="section-header">
		<div>
			<h2 id="projects-heading">Projects</h2>
			<p class="section-subtitle">Selected open-source tools and applications.</p>
		</div>

		<div class="filter-bar" role="group" aria-label="Filter projects by language">
			{#each LANGUAGES as lang (lang)}
				<button
					type="button"
					class={['filter-pill', { active: selectedLanguage === lang }]}
					aria-pressed={selectedLanguage === lang}
					onclick={() => (selectedLanguage = lang)}
				>
					{lang}
				</button>
			{/each}
		</div>
	</div>

	<div class="project-grid">
		{#each filteredProjects as project (project.name)}
			<article
				class={['project-card', { featured: selectedLanguage === 'All' && Boolean(project.highlight) }]}
			>
				<div class="card-top">
					<div class="lang-tag">
						<span
							class="lang-dot"
							style:background-color={LANGUAGE_COLORS[project.language]}
							aria-hidden="true"
						></span>
						<span>{project.language}</span>
					</div>

					{#if project.highlight}
						<span class="highlight-badge" aria-label="4 GitHub stars">
							<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
								<path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z" />
							</svg>
							<span>{project.highlight.replace('★', '')}</span>
						</span>
					{/if}
				</div>

				<h3 class="project-title">
					<a href={project.url} target="_blank" rel="noopener noreferrer">
						{project.name}
						<svg class="external-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
							<path d="M7 17 17 7" />
							<path d="M7 7h10v10" />
						</svg>
					</a>
				</h3>

				<p class="project-desc">{project.description}</p>
			</article>
		{/each}
	</div>
</section>

<section id="about" class="section" aria-labelledby="about-heading">
	<div class="section-header">
		<div>
			<h2 id="about-heading">About &amp; Stack</h2>
			<p class="section-subtitle">
				Focused on small, dependable software that respects the user's machine.
			</p>
		</div>
	</div>

	<div class="about-grid">
		{#each focusAreas as area (area.title)}
			<div class="about-card">
				<h3>{area.title}</h3>
				<p>{area.summary}</p>
				<ul class="stack-list">
					{#each area.stack as item (item)}
						<li>{item}</li>
					{/each}
				</ul>
			</div>
		{/each}
	</div>
</section>

<footer id="contact" class="site-footer" aria-labelledby="contact-heading">
	<div class="footer-top">
		<div>
			<h2 id="contact-heading">Get in touch</h2>
			<p class="section-subtitle">
				Open to interesting engineering problems, tooling collaborations, and a quick hello.
			</p>
		</div>

		<div class="contact-links">
			<a class="btn btn-primary" href="mailto:agnan.primahardika@gmail.com">
				agnan.primahardika@gmail.com
			</a>
			<a
				class="btn btn-secondary"
				href="https://github.com/agnanp"
				target="_blank"
				rel="noopener noreferrer"
			>
				github.com/agnanp
				<svg class="icon-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
					<path d="M7 17 17 7" />
					<path d="M7 7h10v10" />
				</svg>
			</a>
		</div>
	</div>

	<div class="footer-bottom">
		<span>© {year} Agnan Primahardika</span>
		<span class="mono">apr.my.id</span>
	</div>
</footer>

<style>
	.hero {
		padding: 5.5rem 0 4rem;
		border-bottom: 1px solid var(--border);
	}

	.hero-meta {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		margin-top: 1.25rem;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: var(--text-muted);
	}

	.status-dot {
		width: 0.45rem;
		height: 0.45rem;
		border-radius: 50%;
		background: var(--accent-secondary);
		box-shadow: 0 0 0 3px var(--accent-secondary-soft);
	}

	h1 {
		margin: 0;
		font-size: clamp(2.25rem, 5vw, 3.4rem);
		font-weight: 700;
		letter-spacing: -0.035em;
		line-height: 1.1;
		text-wrap: balance;
	}

	.tagline {
		margin: 1.15rem 0 0;
		max-width: 38rem;
		font-size: clamp(1.05rem, 2.2vw, 1.25rem);
		color: var(--text-muted);
		line-height: 1.6;
	}

	.hero-actions {
		margin-top: 2rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		padding: 0.65rem 1.15rem;
		border-radius: 9px;
		font-size: 0.92rem;
		font-weight: 600;
		text-decoration: none;
		transition: border-color 140ms ease, background-color 140ms ease, transform 140ms ease;
	}

	.btn-primary {
		background: var(--accent);
		color: var(--accent-fg);
		border: 1px solid transparent;
	}

	.btn-primary:hover {
		filter: brightness(1.08);
	}

	.icon-arrow {
		flex-shrink: 0;
		transition: transform 140ms ease;
	}

	.btn:hover .icon-arrow {
		transform: translate(2px, -2px);
	}

	.btn-secondary {
		background: var(--bg-elevated);
		color: var(--text);
		border: 1px solid var(--border);
	}

	.btn-secondary:hover {
		border-color: var(--border-strong);
		background: var(--bg-subtle);
	}

	.section {
		padding: 4rem 0;
		border-bottom: 1px solid var(--border);
		scroll-margin-top: 4.5rem;
	}

	.section-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1.25rem;
		margin-bottom: 2rem;
	}

	h2 {
		margin: 0;
		font-size: 1.5rem;
		font-weight: 700;
		letter-spacing: -0.025em;
	}

	.section-subtitle {
		margin: 0.35rem 0 0;
		color: var(--text-muted);
		font-size: 0.95rem;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.filter-pill {
		padding: 0.4rem 0.85rem;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 0.8rem;
		cursor: pointer;
		transition: border-color 140ms ease, color 140ms ease, background-color 140ms ease;
	}

	.filter-pill:hover {
		border-color: var(--border-strong);
		color: var(--text);
	}

	.filter-pill.active {
		background: var(--accent-soft);
		border-color: var(--accent);
		color: var(--accent);
	}

	.project-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 1rem;
	}

	.project-card {
		position: relative;
		display: flex;
		flex-direction: column;
		padding: 1.35rem;
		border-radius: var(--radius);
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		transition: border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease;
	}

	.project-card.featured {
		grid-column: span 2;
	}

	.project-card:hover {
		border-color: var(--border-strong);
		transform: translateY(-2px);
		box-shadow: 0 8px 24px -12px rgba(0, 0, 0, 0.25);
	}

	.project-title a::after {
		content: '';
		position: absolute;
		inset: 0;
		border-radius: var(--radius);
	}

	.card-top {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem;
		margin-bottom: 0.85rem;
	}

	.lang-tag {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		font-family: var(--font-mono);
		font-size: 0.78rem;
		color: var(--text-muted);
	}

	.lang-dot {
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
	}

	.highlight-badge {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 500;
		padding: 0.15rem 0.5rem;
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent);
	}

	.project-title {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 600;
		letter-spacing: -0.015em;
	}

	.project-title a {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		text-decoration: none;
	}

	.project-title a:hover {
		color: var(--accent);
	}

	.external-arrow {
		font-size: 0.85em;
		color: var(--text-muted);
		transition: transform 140ms ease, color 140ms ease;
	}

	.project-title a:hover .external-arrow {
		color: var(--accent);
		transform: translate(2px, -2px);
	}

	.project-desc {
		margin: 0.6rem 0 0;
		font-size: 0.9rem;
		color: var(--text-muted);
		line-height: 1.55;
	}

	.about-grid {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 1rem;
	}

	.about-card {
		padding: 1.25rem;
		border-radius: var(--radius);
		border: 1px solid var(--border);
		background: var(--bg-elevated);
	}

	.about-card h3 {
		margin: 0;
		font-size: 1rem;
		font-weight: 600;
	}

	.about-card p {
		margin: 0.55rem 0 1rem;
		font-size: 0.9rem;
		color: var(--text-muted);
		line-height: 1.55;
	}

	.stack-list {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.stack-list li {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		padding: 0.2rem 0.55rem;
		border-radius: 6px;
		background: var(--bg-subtle);
		color: var(--text-muted);
	}

	.site-footer {
		padding-top: 4rem;
		scroll-margin-top: 4.5rem;
	}

	.footer-top {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1.5rem;
		padding-bottom: 3rem;
		border-bottom: 1px solid var(--border);
	}

	.contact-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.footer-bottom {
		padding-top: 1.5rem;
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: 0.85rem;
		color: var(--text-muted);
	}

	.mono {
		font-family: var(--font-mono);
	}

	@media (max-width: 820px) {
		.project-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.project-card.featured {
			grid-column: span 2;
		}
	}

	@media (max-width: 640px) {
		.hero {
			padding: 3.5rem 0 3rem;
		}

		.section {
			padding: 3rem 0;
		}

		.project-grid {
			grid-template-columns: 1fr;
		}

		.project-card.featured {
			grid-column: span 1;
		}
	}
</style>