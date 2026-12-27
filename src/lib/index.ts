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

export interface WorkSystem {
	title: string;
	domain: string;
	summary: string;
	stack: string[];
}

export const workSystems: WorkSystem[] = [
	{
		title: 'Edge ALPR and computer vision',
		domain: 'Production · Edge AI',
		summary:
			'License plate recognition pipelines running on CPU and GPU. Includes Rust object tracking, vehicle classification, and multi-camera video analytics.',
		stack: ['Rust', 'Python', 'YOLOv9', 'ONNX', 'OpenVINO', 'ByteTrack']
	},
	{
		title: 'Unattended kiosk and hardware systems',
		domain: 'Production · Desktop and hardware',
		summary:
			'Entry and exit gate apps for unattended and staffed lanes. Connect serial printers, QRIS and prepaid readers, and local-first SQLite sync.',
		stack: ['Rust', 'Tauri', 'Svelte', 'SQLite', 'ESC/POS']
	},
	{
		title: 'Embedded and IoT field systems',
		domain: 'Production · Embedded Linux',
		summary:
			'Unattended sensor devices for field sites. Run sensor input, automated health checks, and recovery on low-power Linux boards.',
		stack: ['Raspberry Pi', 'Python', 'Linux', 'GPIO']
	}
];

export const projects: Project[] = [
	{
		name: 'bytetrack-rs',
		language: 'Rust',
		description:
			'Pure Rust ByteTrack multi-object tracker with zero runtime dependencies and PyO3 Python bindings. 120x to 160x faster than Python ByteTrack.',
		url: 'https://github.com/agnanp/bytetrack-rs',
		highlight: '120–160× vs Python'
	},
	{
		name: 'praydo',
		language: 'TypeScript',
		description:
			'Cross-platform desktop app for Muslim prayer times. Simple, modern, and built to help you pray on time.',
		url: 'https://github.com/agnanp/praydo',
		highlight: '4★'
	},
	{
		name: 'weftdesk',
		language: 'Rust',
		description:
			'Browser-based Linux remote desktop over Tailscale and WebRTC. No client app and no open ports.',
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
			'Lightweight Linux evdev and uinput mouse debouncer. Stops double-clicking and dropped drags on Wayland and X11.',
		url: 'https://github.com/agnanp/linux-mouse-debounce'
	},
	{
		name: 'evomem-antigravity',
		language: 'Python',
		description:
			'Persistent memory for Antigravity CLI built on evomem, with automatic recall hooks.',
		url: 'https://github.com/agnanp/evomem-antigravity'
	}
];
