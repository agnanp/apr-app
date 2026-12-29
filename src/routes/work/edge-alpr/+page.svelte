<script lang="ts">
	interface GateStep {
		id: number;
		label: string;
		title: string;
		short: string;
		elapsed: string;
		status: string;
		detail: string;
	}

	const STEPS: GateStep[] = [
		{
			id: 0,
			label: 'Step 1 · Input',
			title: 'Gate camera',
			short: 'Captures car at lane',
			elapsed: '0 ms',
			status: 'Vehicle detected at the lane',
			detail: 'The entry camera takes a clear photo as the car pulls up to the gate.'
		},
		{
			id: 1,
			label: 'Step 2 · AI reader',
			title: 'Plate reader',
			short: 'Reads plate on the PC',
			elapsed: '100 ms',
			status: 'Read plate AB 1234 XY',
			detail: 'Finds the car, crops the plate, and reads the text right on the gate PC. No internet or cloud server is needed.'
		},
		{
			id: 2,
			label: 'Step 3 · Check',
			title: 'Validation',
			short: 'Checks plate rules',
			elapsed: '105 ms',
			status: 'Plate is valid and saved locally',
			detail: 'Checks Indonesian plate rules and saves the entry right away on the local computer.'
		},
		{
			id: 3,
			label: 'Step 4 · Hardware',
			title: 'Gate and printer',
			short: 'Opens arm and prints',
			elapsed: '220 ms',
			status: 'Barrier opening and ticket printing',
			detail: 'Sends the open signal to the barrier gate and prints the entry ticket.'
		},
		{
			id: 4,
			label: 'Step 5 · Screen',
			title: 'Gate screen',
			short: 'Live status for staff',
			elapsed: '235 ms',
			status: 'Gate is open and ready',
			detail: 'Updates the gate monitor with the plate number, time, and entry status.'
		}
	];

	let activeStep = $state(1);
	let isRunning = $state(false);
	let hasCompleted = $state(false);
	let timers: ReturnType<typeof setTimeout>[] = [];

	const current = $derived(STEPS[activeStep]);
	const gateOpen = $derived(activeStep >= 3);

	function clearTimers() {
		for (const t of timers) clearTimeout(t);
		timers = [];
	}

	function runSimulation() {
		clearTimers();
		isRunning = true;
		hasCompleted = false;
		activeStep = 0;

		const stepDelays = [900, 1850, 2750, 3650];
		stepDelays.forEach((delay, idx) => {
			timers.push(
				setTimeout(() => {
					activeStep = idx + 1;
					if (idx === stepDelays.length - 1) {
						isRunning = false;
						hasCompleted = true;
					}
				}, delay)
			);
		});
	}

	function selectStep(index: number) {
		clearTimers();
		isRunning = false;
		activeStep = index;
	}

	$effect(() => {
		return () => clearTimers();
	});
</script>

<svelte:head>
	<title>Automatic license plate reader — Agnan Primahardika</title>
	<meta
		name="description"
		content="How we replaced expensive servers with a standard office PC to read license plates in about 100 milliseconds end to end, even without internet."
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
		<p class="cs-meta">Case study · Parking gate software and computer vision</p>
		<h1>Reading license plates in about 100 ms on a standard PC</h1>
		<p class="cs-lead">
			Parking gates need to open fast, even at night, in the rain, or when the internet goes down.
			I rebuilt our license plate reader and gate software so it runs smoothly on a regular office
			PC instead of expensive specialized servers.
		</p>
	</header>

	<section class="spec-strip" aria-label="Key results">
		<div class="spec-cell">
			<span class="spec-label">Reading speed</span>
			<strong class="spec-value">About 100 ms</strong>
			<span class="spec-note">Full photo-to-plate read, faster than a blink</span>
		</div>
		<div class="spec-cell">
			<span class="spec-label">Hardware needed</span>
			<strong class="spec-value">Standard office PC</strong>
			<span class="spec-note">No expensive graphics card needed</span>
		</div>
		<div class="spec-cell">
			<span class="spec-label">Reliability</span>
			<strong class="spec-value">100% offline</strong>
			<span class="spec-note">Works even if internet drops</span>
		</div>
		<div class="spec-cell">
			<span class="spec-label">Deployment</span>
			<strong class="spec-value">Single or multi-lane</strong>
			<span class="spec-note">Built in or shared over local network</span>
		</div>
	</section>

	<section id="gate-sim" class="cs-section" aria-labelledby="how-it-works">
		<div class="sim-header">
			<div>
				<h2 id="how-it-works">How the gate works, start to finish</h2>
				<p class="section-intro">
					Everything happens locally on the gate PC in five steps. There is no waiting for a remote
					cloud server.
				</p>
			</div>

			<button
				id="sim-trigger"
				type="button"
				class="sim-btn"
				onclick={runSimulation}
			>
				<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
					{#if isRunning}
						<rect x="6" y="5" width="4" height="14" rx="1" />
						<rect x="14" y="5" width="4" height="14" rx="1" />
					{:else}
						<path d="M8 5.14v14l11-7-11-7Z" />
					{/if}
				</svg>
				<span>{isRunning ? 'Simulating…' : hasCompleted ? 'Replay simulation' : 'Simulate car arrival'}</span>
			</button>
		</div>

		<div class="pipeline-stage" role="region" aria-label="Interactive five-step gate flow">
			<ol class="step-track">
				{#each STEPS as step, i (step.id)}
					<li class="step-item">
						<button
							type="button"
							class={['step-card', { active: i === activeStep, passed: i < activeStep }]}
							aria-current={i === activeStep ? 'step' : undefined}
							onclick={() => selectStep(i)}
						>
							<span class="step-kicker">{step.label}</span>
							<span class="step-title">{step.title}</span>
							<span class="step-short">{step.short}</span>
						</button>

						{#if i < STEPS.length - 1}
							<div
								class={['step-connector', { lit: i <= activeStep, pulsing: isRunning && i === activeStep }]}
								aria-hidden="true"
							>
								<span class="connector-line"></span>
								<span class="connector-pulse"></span>
							</div>
						{/if}
					</li>
				{/each}
			</ol>

			<div class="telemetry-bar" aria-live="polite" aria-atomic="true">
				<div class="telemetry-main">
					<div class="telemetry-tags">
						<span class="plate-chip">AB 1234 XY</span>
						<span class="time-chip">{current.elapsed} local</span>
					</div>
					<p class="telemetry-status">
						<span class="telemetry-headline">{current.status}.</span>
						<span>{current.detail}</span>
					</p>
				</div>

				<div class={['barrier-widget', { open: gateOpen }]} aria-hidden="true">
					<svg width="56" height="36" viewBox="0 0 56 36" fill="none">
						<line x1="2" y1="33" x2="54" y2="33" stroke="var(--border-strong)" stroke-width="1.5" stroke-linecap="round" />
						<rect x="6" y="15" width="10" height="18" rx="2" fill="var(--bg-subtle)" stroke="var(--border-strong)" stroke-width="1.4" />
						<circle cx="11" cy="21" r="2" class="barrier-led" />
						<g class="barrier-arm">
							<line x1="14" y1="20" x2="50" y2="20" stroke="var(--accent)" stroke-width="3" stroke-linecap="round" />
						</g>
					</svg>
					<span class="barrier-label">{gateOpen ? 'Open' : 'Closed'}</span>
				</div>
			</div>
		</div>
	</section>

	<section class="cs-section" aria-labelledby="decisions">
		<h2 id="decisions">Why we built it this way</h2>
		<p class="section-intro">
			Every choice focused on lowering hardware cost per site and preventing cars from getting
			stuck at the gate.
		</p>

		<div class="decision-list">
			<div class="decision-row">
				<h3>A standard PC instead of expensive servers</h3>
				<p>
					We trimmed the AI model to focus only on license plates and made it smaller and faster.
					That removed the need for costly graphics cards, internet delays, and monthly cloud fees.
				</p>
			</div>

			<div class="decision-row">
				<h3>Lightweight software built to run all day</h3>
				<p>
					Gate computers run day and night on modest hardware. We built lightweight desktop
					software that keeps memory use low and handles heavy camera work in the background, so
					the gate screen stays responsive under load.
				</p>
			</div>

			<div class="decision-row">
				<h3>Two flexible ways to install</h3>
				<p>
					Busy locations can run one shared plate-reading computer on the local network to serve
					several lanes at once. Smaller sites run everything directly inside the gate computer
					with no extra server needed.
				</p>
			</div>

			<div class="decision-row">
				<h3>Save locally first, sync when online</h3>
				<p>
					Every entry, exit, and payment is saved on the gate computer right away. If a site loses
					internet, the barrier still opens normally and records sync automatically once the
					connection returns.
				</p>
			</div>
		</div>
	</section>

	<section class="cs-section" aria-labelledby="problems">
		<h2 id="problems">Real-world problems solved</h2>
		<ul class="problem-list">
			<li>
				<strong>Nighttime glare and rain:</strong> Tuned plate detection so headlights and wet
				roads do not cause wrong reads.
			</li>
			<li>
				<strong>Cars waiting in line:</strong> Added checks across several camera frames so idling
				vehicles do not trigger the gate twice.
			</li>
			<li>
				<strong>Indonesian plate rules:</strong> Built format checks based on official Indonesian
				plate standards (Perpol No. 7/2021) to catch misread characters before saving a ticket.
			</li>
			<li>
				<strong>Easy drop-in upgrade:</strong> Kept the exact same connection format as the older
				system so existing parking sites could switch without rebuilding other tools.
			</li>
		</ul>
	</section>

	<footer class="cs-footer">
		<a class="back-link" href="/#work">← Back to portfolio</a>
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
		font-size: 0.76rem;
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
		margin: 0.5rem 0 0;
		max-width: 60ch;
		font-size: 0.96rem;
		color: var(--text-muted);
	}

	.sim-header {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-end;
		justify-content: space-between;
		gap: 1rem 1.5rem;
		margin-bottom: 1.75rem;
	}

	.sim-header > div {
		flex: 1 1 24rem;
		min-width: 0;
	}

	.sim-btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.6rem 1.05rem;
		border-radius: 9px;
		border: 1px solid transparent;
		background: var(--accent);
		color: var(--accent-fg);
		font-family: inherit;
		font-size: 0.88rem;
		font-weight: 600;
		cursor: pointer;
		transition: filter 140ms ease, background-color 180ms ease;
	}

	.sim-btn:hover {
		filter: brightness(1.08);
	}

	.pipeline-stage {
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.step-track {
		display: grid;
		grid-template-columns: repeat(5, minmax(0, 1fr));
		align-items: stretch;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.step-item {
		display: flex;
		align-items: stretch;
		min-width: 0;
	}

	.step-card {
		flex: 1;
		min-width: 0;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.25rem;
		padding: 0.95rem 0.9rem;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--bg-elevated);
		color: var(--text);
		text-align: left;
		font-family: inherit;
		cursor: pointer;
		transition:
			border-color 220ms cubic-bezier(0.16, 1, 0.3, 1),
			background-color 220ms cubic-bezier(0.16, 1, 0.3, 1),
			box-shadow 220ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	.step-card:hover {
		border-color: var(--border-strong);
	}

	.step-card.passed {
		border-color: var(--border-strong);
	}

	.step-card.active {
		border-color: var(--accent);
		background: color-mix(in srgb, var(--accent-soft) 55%, var(--bg-elevated));
		box-shadow: 0 6px 20px -12px var(--accent);
	}

	.step-kicker {
		font-family: var(--font-mono);
		font-size: 0.68rem;
		color: var(--text-muted);
		transition: color 180ms ease;
	}

	.step-card.active .step-kicker {
		color: var(--accent);
	}

	.step-title {
		font-size: 0.92rem;
		font-weight: 600;
		letter-spacing: -0.01em;
		line-height: 1.25;
	}

	.step-short {
		font-size: 0.78rem;
		color: var(--text-muted);
		line-height: 1.35;
	}

	.step-connector {
		position: relative;
		align-self: center;
		width: 1.15rem;
		height: 2px;
		flex-shrink: 0;
		overflow: hidden;
	}

	.connector-line {
		position: absolute;
		inset: 0;
		background: var(--border);
		transition: background-color 240ms ease;
	}

	.step-connector.lit .connector-line {
		background: var(--accent);
		opacity: 0.55;
	}

	.connector-pulse {
		position: absolute;
		top: 0;
		left: -50%;
		width: 55%;
		height: 100%;
		background: var(--accent);
		opacity: 0;
	}

	.step-connector.pulsing .connector-pulse {
		opacity: 1;
		animation: pulse-flow 750ms cubic-bezier(0.16, 1, 0.3, 1) infinite;
	}

	@keyframes pulse-flow {
		from {
			transform: translateX(0);
			opacity: 0.2;
		}
		50% {
			opacity: 1;
		}
		to {
			transform: translateX(280%);
			opacity: 0;
		}
	}

	.telemetry-bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1.25rem;
		padding: 1rem 1.2rem;
		border-radius: 10px;
		border: 1px solid var(--border);
		background: var(--bg-elevated);
	}

	.telemetry-main {
		display: flex;
		flex-direction: column;
		gap: 0.4rem;
		min-width: 0;
	}

	.telemetry-tags {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
	}

	.plate-chip {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		padding: 0.18rem 0.55rem;
		border-radius: 5px;
		border: 1px solid var(--border-strong);
		background: var(--bg-subtle);
		color: var(--text);
	}

	.time-chip {
		font-family: var(--font-mono);
		font-size: 0.76rem;
		color: var(--accent);
	}

	.telemetry-status {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
		font-size: 0.9rem;
		color: var(--text-muted);
		line-height: 1.5;
	}

	.telemetry-headline {
		color: var(--text);
		font-weight: 600;
	}

	.barrier-widget {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.15rem;
		flex-shrink: 0;
	}

	.barrier-led {
		fill: var(--text-muted);
		transition: fill 220ms ease;
	}

	.barrier-widget.open .barrier-led {
		fill: var(--accent-secondary);
	}

	.barrier-arm {
		transform-origin: 14px 20px;
		transform: rotate(0deg);
		transition: transform 420ms cubic-bezier(0.16, 1, 0.3, 1);
	}

	.barrier-widget.open .barrier-arm {
		transform: rotate(-68deg);
	}

	.barrier-label {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		color: var(--text-muted);
	}

	.barrier-widget.open .barrier-label {
		color: var(--accent-secondary);
	}

	.decision-list {
		display: flex;
		flex-direction: column;
		margin-top: 1.5rem;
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

	@media (prefers-reduced-motion: reduce) {
		.connector-pulse {
			display: none;
		}
		.barrier-arm {
			transition: none;
		}
	}

	@media (max-width: 820px) {
		.step-track {
			grid-template-columns: 1fr;
			gap: 0;
		}

		.step-item {
			flex-direction: column;
			align-items: stretch;
		}

		.step-connector {
			width: 2px;
			height: 0.85rem;
			margin-left: 1.25rem;
		}

		.connector-pulse {
			display: none;
		}

		.telemetry-bar {
			flex-direction: column;
			align-items: flex-start;
		}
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

	@media (pointer: coarse) {
		.sim-btn,
		.step-card {
			min-height: 2.75rem;
		}
	}
</style>
