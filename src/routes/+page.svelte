<script lang="ts">
	import {
		LANGUAGES,
		LANGUAGE_COLORS,
		projects,
		workSystems,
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
			title: 'Edge AI and computer vision',
			summary:
				'Real-time inference pipelines, object tracking, and model tuning for CPU and GPU edge devices.',
			stack: ['Rust', 'Python', 'YOLOv9', 'ONNX', 'OpenVINO']
		},
		{
			title: 'Hardware and desktop systems',
			summary:
				'Reliable kiosks, cross-platform desktop apps, Linux input tools, and embedded field devices.',
			stack: ['Rust', 'Tauri v2', 'Svelte 5', 'Linux']
		},
		{
			title: 'Developer tooling and web',
			summary:
				'MCP servers, static analyzers, CLIs, and minimal web apps built for fast feedback.',
			stack: ['TypeScript', 'SvelteKit', 'Cloudflare Workers', 'MCP']
		}
	];

	const year = new Date().getFullYear();
</script>

<section class="hero" aria-labelledby="hero-heading">
	<h1 id="hero-heading">Agnan Primahardika</h1>
	<p class="tagline">
		Systems and AI engineer building edge computer vision, hardware kiosks, and Linux developer
		tools.
	</p>

	<div class="hero-meta">
		<span class="status-dot" aria-hidden="true"></span>
		<span>Yogyakarta, Indonesia</span>
	</div>

	<div class="hero-actions">
		<a class="btn btn-primary" href="mailto:agnan.primahardika@gmail.com">Get in touch</a>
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

<section id="work" class="section" aria-labelledby="work-heading">
	<div class="section-header">
		<div>
			<h2 id="work-heading">Selected work</h2>
			<p class="section-subtitle">
				Production systems built for edge hardware and field deployments.
			</p>
		</div>
	</div>

	<div class="work-list">
		{#each workSystems as work (work.title)}
			<article class="work-row">
				<div class="work-aside">
					<span class="work-domain">{work.domain}</span>
				</div>
				<div class="work-body">
					<h3>{work.title}</h3>
					<p class="work-summary">{work.summary}</p>
					<ul class="stack-list">
						{#each work.stack as tech (tech)}
							<li>{tech}</li>
						{/each}
					</ul>
				</div>
			</article>
		{/each}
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
			<h2 id="about-heading">About and stack</h2>
			<p class="section-subtitle">
				Small, reliable software that respects the user's machine.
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
				Open to engineering roles, tooling projects, or a quick hello.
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
		font-family: var(--font-display);
		font-size: clamp(2.85rem, 6.5vw, 4.5rem);
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.04;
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
		font-family: var(--font-display);
		font-size: clamp(1.8rem, 3vw, 2.2rem);
		font-weight: 400;
		letter-spacing: -0.015em;
		line-height: 1.15;
		text-wrap: balance;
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

	.work-list {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--border);
	}

	.work-row {
		display: grid;
		grid-template-columns: 14rem minmax(0, 1fr);
		gap: 0.75rem 2rem;
		padding: 1.65rem 0;
		border-bottom: 1px solid var(--border);
	}

	.work-aside {
		padding-top: 0.2rem;
	}

	.work-body h3 {
		margin: 0;
		font-size: 1.1rem;
		font-weight: 600;
		letter-spacing: -0.015em;
	}

	.work-domain {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		color: var(--text-muted);
	}

	.work-summary {
		margin: 0.5rem 0 1rem;
		max-width: 62ch;
		font-size: 0.93rem;
		color: var(--text-muted);
		line-height: 1.6;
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
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
	}

	.about-card {
		padding-top: 1.15rem;
		border-top: 1px solid var(--border-strong);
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

	@media (max-width: 720px) {
		.work-row {
			grid-template-columns: 1fr;
			gap: 0.35rem;
		}

		.about-grid {
			grid-template-columns: 1fr;
			gap: 1.5rem;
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