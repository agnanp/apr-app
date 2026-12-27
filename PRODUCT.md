# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Hiring managers and tech leads evaluating Agnan Primahardika's engineering background and shipped systems.
- **Job to be done:** Quickly understand what Agnan builds (edge computer vision, hardware-integrated kiosks, embedded Linux, and open-source developer tools), verify real technical depth, and decide whether to reach out.

## Product Purpose

`apr.my.id` is the personal engineering portfolio for Agnan Primahardika (Yogyakarta, Indonesia). Success means a visitor understands his production systems work and open-source projects on the first read and reaches out via email (`agnan.primahardika@gmail.com`) or explores his GitHub (`github.com/agnanp`).

## Positioning

Unlike generic web-only portfolios, `apr.my.id` highlights end-to-end systems engineering across edge AI (CPU/GPU ALPR, Rust object tracking), hardware-integrated desktop kiosks (Tauri, serial printers, payment readers, local-first SQLite), and embedded Linux field devices alongside public open-source tools.

## Operating Context

- Viewed on desktop and mobile browsers by technical evaluators and recruiters, often in a quick 30-to-60-second scan.
- Hosted on Cloudflare Workers (`apr-app`) at `https://apr.my.id/`.

## Capabilities and Constraints

- **Confidentiality:** Employer name, client names, internal repository names, and proprietary code must stay private. Work systems are described at a high-level architectural and capability level only.
- **Scope:** Personal portfolio showcasing selected production work, filterable open-source GitHub projects, engineering focus areas, and direct contact links.
- **Tech host:** SvelteKit 3 + Svelte 5 deployed to Cloudflare Workers (`apr-app`).
- **Copy:** Plain, direct English without hype or filler (following `english-plain` and RASA).

## Brand Commitments

- **Name & domain:** Agnan Primahardika — `apr.my.id`.
- **Voice:** Direct, concrete, grounded, and free of buzzwords.

## Evidence on Hand

- **Selected production work (anonymized):** Edge ALPR and computer vision; Unattended kiosk and hardware systems; Embedded and IoT field systems (in `src/lib/index.ts`).
- **Open-source GitHub projects (`github.com/agnanp`):** `bytetrack-rs`, `praydo` (4★), `weftdesk`, `tauri-ai-tools`, `linux-mouse-debounce`, `evomem-antigravity` (in `src/lib/index.ts`).
- **Absences not to fabricate:** No testimonials, client logos, private benchmarks, or unverifiable metrics.

## Product Principles

1. **Clarity on first read:** Technical evaluators should grasp scope, stack, and credibility in under a minute.
2. **Real work only:** Show real shipped systems and real public repositories; never invent claims or metrics.
3. **Strict confidentiality:** Communicate engineering depth without exposing employer, client, or proprietary details.
4. **Fast and lightweight:** Keep the site minimal, responsive, and zero-bloat so the work itself leads.

## Accessibility & Inclusion

- Readable by both native and non-native English readers (plain language, sentence case, short sentences).
- Keyboard navigable with visible focus states and `prefers-reduced-motion` support.
