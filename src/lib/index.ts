export const LANGUAGES = ['All', 'TypeScript', 'Rust', 'Python'] as const;

export type LanguageFilter = (typeof LANGUAGES)[number];
export type ProjectLanguage = Exclude<LanguageFilter, 'All'>;

export interface Project {
	name: string;
	language: ProjectLanguage;
	description: string;
	url: string;
	highlight?: string;
}

export const LANGUAGE_COLORS: Record<ProjectLanguage, string> = {
	TypeScript: '#3178c6',
	Rust: '#e46c44',
	Python: '#3b82f6'
};

export const projects: Project[] = [
	{
		name: 'praydo',
		language: 'TypeScript',
		description:
			'Cross-platform desktop application for Muslim prayer times — simple, modern, and built to pray on time.',
		url: 'https://github.com/agnanp/praydo',
		highlight: '4★'
	},
	{
		name: 'weftdesk',
		language: 'Rust',
		description:
			'Browser-based Linux remote desktop over Tailscale and WebRTC — no client app, no open ports.',
		url: 'https://github.com/agnanp/weftdesk'
	},
	{
		name: 'tauri-ai-tools',
		language: 'TypeScript',
		description: 'Tauri v2 docs MCP server, static autofixer, CLI, and AI editor plugins.',
		url: 'https://github.com/agnanp/tauri-ai-tools'
	},
	{
		name: 'linux-mouse-debounce',
		language: 'Python',
		description:
			'Lightweight Linux evdev/uinput mouse debouncer that stops double-clicking and dropped drags on Wayland and X11.',
		url: 'https://github.com/agnanp/linux-mouse-debounce'
	},
	{
		name: 'evomem-antigravity',
		language: 'Python',
		description:
			'Hybrid persistent memory for Antigravity CLI using evomem with automatic recall hooks.',
		url: 'https://github.com/agnanp/evomem-antigravity'
	}
];
