<svelte:head>
	<title>Edge ALPR and parking kiosk — Agnan Primahardika</title>
	<meta
		name="description"
		content="How we replaced expensive GPU servers with a standard CPU to read license plates in 15 to 35 milliseconds, offline-first."
	/>
</svelte:head>

<article class="case-study">
	<a class="back-link" href="/#work">
		<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
			<path d="m15 18-6-6 6-6" />
		</svg>
		Back to portfolio
	</a>

	<header class="cs-header">
		<p class="cs-meta">Case study · Production edge AI and desktop systems</p>
		<h1>Reading license plates in 15–35 ms without a GPU</h1>
		<p class="cs-lead">
			Parking gates need to open fast, even at night, in the rain, or when the internet goes down.
			I rebuilt our license plate reader and kiosk software to run on a standard office PC instead
			of expensive GPU servers.
		</p>
	</header>

	<section class="spec-strip" aria-label="Key results">
		<div class="spec-cell">
			<span class="spec-label">Reading speed</span>
			<strong class="spec-value">15–35 ms</strong>
			<span class="spec-note">Faster than a blink of an eye</span>
		</div>
		<div class="spec-cell">
			<span class="spec-label">Hardware needed</span>
			<strong class="spec-value">Standard CPU</strong>
			<span class="spec-note">Intel Core i5, no GPU required</span>
		</div>
		<div class="spec-cell">
			<span class="spec-label">Reliability</span>
			<strong class="spec-value">100% Offline</strong>
			<span class="spec-note">Works even if internet drops</span>
		</div>
		<div class="spec-cell">
			<span class="spec-label">Core stack</span>
			<strong class="spec-value">Rust · OpenVINO</strong>
			<span class="spec-note">With Tauri and local SQLite</span>
		</div>
	</section>

	<section class="cs-section" aria-labelledby="how-it-works">
		<h2 id="how-it-works">How the gate works, start to finish</h2>
		<p class="section-intro">
			Everything happens locally on the gate PC in five steps — no cloud round-trip and no waiting
			for a remote server.
		</p>

		<div class="pipeline-wrap" role="img" aria-label="Five-step gate flow: Camera captures car, AI reads plate locally, System checks plate and local database, Gate opens and prints ticket, Kiosk screen shows live status">
			<svg class="pipeline-svg" viewBox="0 0 880 120" fill="none" xmlns="http://www.w3.org/2000/svg">
				<!-- Step 1 -->
				<rect x="4" y="16" width="150" height="88" rx="10" class="node-box" />
				<text x="18" y="42" class="node-step">01 · INPUT</text>
				<text x="18" y="65" class="node-title">Gate camera</text>
				<text x="18" y="85" class="node-desc">Captures car at lane</text>

				<path d="M158 60 H180" class="flow-line" />
				<path d="M175 55 L181 60 L175 65" class="flow-line" />

				<!-- Step 2 -->
				<rect x="184" y="16" width="150" height="88" rx="10" class="node-box node-accent" />
				<text x="198" y="42" class="node-step node-step-accent">02 · EDGE AI</text>
				<text x="198" y="65" class="node-title">Plate reader</text>
				<text x="198" y="85" class="node-desc">OpenVINO INT8 on CPU</text>

				<path d="M338 60 H360" class="flow-line" />
				<path d="M355 55 L361 60 L355 65" class="flow-line" />

				<!-- Step 3 -->
				<rect x="364" y="16" width="150" height="88" rx="10" class="node-box" />
				<text x="378" y="42" class="node-step">03 · CHECK</text>
				<text x="378" y="65" class="node-title">Validation</text>
				<text x="378" y="85" class="node-desc">Plate rules and SQLite</text>

				<path d="M518 60 H540" class="flow-line" />
				<path d="M535 55 L541 60 L535 65" class="flow-line" />

				<!-- Step 4 -->
				<rect x="544" y="16" width="150" height="88" rx="10" class="node-box" />
				<text x="558" y="42" class="node-step">04 · HARDWARE</text>
				<text x="558" y="65" class="node-title">Gate and printer</text>
				<text x="558" y="85" class="node-desc">Opens arm and prints</text>

				<path d="M698 60 H720" class="flow-line" />
				<path d="M715 55 L721 60 L715 65" class="flow-line" />

				<!-- Step 5 -->
				<rect x="724" y="16" width="152" height="88" rx="10" class="node-box" />
				<text x="738" y="42" class="node-step">05 · SCREEN</text>
				<text x="738" y="65" class="node-title">Kiosk display</text>
				<text x="738" y="85" class="node-desc">Live status for staff</text>
			</svg>
		</div>
	</section>

	<section class="cs-section" aria-labelledby="decisions">
		<h2 id="decisions">Key engineering decisions</h2>
		<p class="section-intro">
			Every choice focused on lowering hardware cost per site and preventing cars from getting
			stuck at the gate.
		</p>

		<div class="decision-list">
			<div class="decision-row">
				<h3>Standard CPU instead of a GPU or cloud</h3>
				<p>
					We trimmed the AI model to focus only on license plates and compressed it to INT8 with
					Intel OpenVINO. That removed the need for expensive GPU cards and avoided cloud internet
					delays or monthly per-request fees.
				</p>
			</div>

			<div class="decision-row">
				<h3>Rust and Tauri instead of heavier desktop frameworks</h3>
				<p>
					Gate PCs run 24/7 on modest hardware. Rust keeps memory use low and isolates heavy AI math
					on a dedicated thread, so the network API and touchscreen stay responsive under load.
				</p>
			</div>

			<div class="decision-row">
				<h3>Save locally first, sync when online</h3>
				<p>
					Every entry, exit, and payment is stored in a local SQLite database immediately. If the
					site loses internet, the barrier still opens normally and data syncs automatically once
					the connection returns.
				</p>
			</div>
		</div>
	</section>

	<section class="cs-section" aria-labelledby="problems">
		<h2 id="problems">Real-world problems solved</h2>
		<ul class="problem-list">
			<li>
				<strong>Nighttime glare and rain:</strong> Tuned plate detection and multi-frame checking so
				headlights and wet roads do not cause wrong reads.
			</li>
			<li>
				<strong>Cars waiting in line:</strong> Added confirmation across multiple frames so idling
				vehicles do not trigger the gate twice.
			</li>
			<li>
				<strong>Indonesian plate rules:</strong> Built native format checks (Perpol No. 7/2021) to
				catch misread characters before saving a ticket.
			</li>
			<li>
				<strong>Drop-in upgrade:</strong> Kept the exact same API format as the older GPU service so
				existing sites could switch to CPU without rewriting other systems.
			</li>
		</ul>
	</section>

	<footer class="cs-footer">
		<p class="cs-footer-note">
			Want to see public code from this stack? Check out
			<a href="https://github.com/agnanp/bytetrack-rs" target="_blank" rel="noopener noreferrer">
				bytetrack-rs<span class="sr-only"> (opens in new tab)</span>
			</a>
			(Rust object tracking) or
			<a href="https://github.com/agnanp/tauri-ai-tools" target="_blank" rel="noopener noreferrer">
				tauri-ai-tools<span class="sr-only"> (opens in new tab)</span>
			</a>.
		</p>
		<a class="back-link" href="/#contact">Get in touch →</a>
	</footer>
</article>

<style>
	.case-study {
		padding: 3rem 0 1rem;
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
		font-family: var(--font-mono);
		font-size: 0.82rem;
		color: var(--text-muted);
		text-decoration: none;
	}

	.back-link:hover {
		color: var(--accent);
	}

	.cs-header {
		margin-top: 2rem;
		padding-bottom: 2.5rem;
		border-bottom: 1px solid var(--border);
	}

	.cs-meta {
		margin: 0 0 0.75rem;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: var(--text-muted);
	}

	h1 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(2.4rem, 5.5vw, 3.6rem);
		font-weight: 400;
		letter-spacing: -0.02em;
		line-height: 1.08;
		text-wrap: balance;
	}

	.cs-lead {
		margin: 1.15rem 0 0;
		max-width: 62ch;
		font-size: 1.08rem;
		color: var(--text-muted);
		line-height: 1.65;
	}

	.spec-strip {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		border-bottom: 1px solid var(--border);
	}

	.spec-cell {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
		padding: 1.4rem 1.15rem;
		border-right: 1px solid var(--border);
	}

	.spec-cell:first-child {
		padding-left: 0;
	}

	.spec-cell:last-child {
		border-right: none;
		padding-right: 0;
	}

	.spec-label {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--text-muted);
	}

	.spec-value {
		font-size: 1.15rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: var(--text);
	}

	.spec-note {
		font-size: 0.82rem;
		color: var(--text-muted);
	}

	.cs-section {
		padding: 3rem 0;
		border-bottom: 1px solid var(--border);
	}

	h2 {
		margin: 0;
		font-family: var(--font-display);
		font-size: clamp(1.7rem, 3vw, 2.1rem);
		font-weight: 400;
		letter-spacing: -0.015em;
		line-height: 1.15;
	}

	.section-intro {
		margin: 0.5rem 0 1.75rem;
		max-width: 62ch;
		font-size: 0.96rem;
		color: var(--text-muted);
	}

	.pipeline-wrap {
		overflow-x: auto;
		padding: 0.5rem 0;
	}

	.pipeline-svg {
		width: 100%;
		min-width: 680px;
		height: auto;
		display: block;
	}

	.node-box {
		fill: var(--bg-elevated);
		stroke: var(--border-strong);
		stroke-width: 1.2;
	}

	.node-accent {
		stroke: var(--accent);
		stroke-width: 1.6;
	}

	.node-step {
		fill: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.04em;
	}

	.node-step-accent {
		fill: var(--accent);
	}

	.node-title {
		fill: var(--text);
		font-family: var(--font-sans);
		font-size: 14px;
		font-weight: 600;
	}

	.node-desc {
		fill: var(--text-muted);
		font-family: var(--font-sans);
		font-size: 11.5px;
	}

	.flow-line {
		stroke: var(--border-strong);
		stroke-width: 1.5;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.decision-list {
		display: flex;
		flex-direction: column;
		border-top: 1px solid var(--border);
	}

	.decision-row {
		display: grid;
		grid-template-columns: 17rem minmax(0, 1fr);
		gap: 0.75rem 2rem;
		padding: 1.35rem 0;
		border-bottom: 1px solid var(--border);
	}

	.decision-row h3 {
		margin: 0;
		font-size: 0.98rem;
		font-weight: 600;
		line-height: 1.4;
	}

	.decision-row p {
		margin: 0;
		max-width: 60ch;
		font-size: 0.94rem;
		color: var(--text-muted);
		line-height: 1.65;
	}

	.problem-list {
		margin: 1.25rem 0 0;
		padding-left: 1.2rem;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		max-width: 64ch;
		font-size: 0.95rem;
		color: var(--text-muted);
		line-height: 1.6;
	}

	.problem-list strong {
		color: var(--text);
		font-weight: 600;
	}

	.cs-footer {
		padding-top: 2.5rem;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.cs-footer-note {
		margin: 0;
		font-size: 0.92rem;
		color: var(--text-muted);
	}

	.cs-footer-note a {
		color: var(--accent);
		text-decoration: underline;
	}

	.sr-only {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
		border: 0;
	}

	@media (max-width: 760px) {
		.spec-strip {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.spec-cell {
			padding: 1.1rem 0.75rem;
			border-bottom: 1px solid var(--border);
		}

		.spec-cell:nth-child(odd) {
			padding-left: 0;
		}

		.spec-cell:nth-child(even) {
			border-right: none;
			padding-right: 0;
		}

		.decision-row {
			grid-template-columns: 1fr;
			gap: 0.4rem;
		}
	}
</style>
