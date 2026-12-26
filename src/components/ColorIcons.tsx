const SVG_PROPS = {
	width: 34,
	height: 34,
	viewBox: '0 0 32 32',
	fill: 'none',
	'aria-hidden': true,
};

function ExperienceIcon() {
	return (
		<svg {...SVG_PROPS}>
			<path
				d='M11 9V7.5A2.5 2.5 0 0 1 13.5 5h5A2.5 2.5 0 0 1 21 7.5V9'
				stroke='#b45f1b'
				strokeWidth='2.2'
			/>
			<rect x='3' y='9' width='26' height='18' rx='4' fill='#f0a24b' />
			<path d='M3 13a4 4 0 0 1 4-4h18a4 4 0 0 1 4 4v2.5c-3.6 2.3-8.2 3.5-13 3.5S6.6 17.8 3 15.5V13Z' fill='#d97a2b' />
			<rect x='13.5' y='16.5' width='5' height='5' rx='1.5' fill='#ffe3b8' />
		</svg>
	);
}

function ProjectsIcon() {
	return (
		<svg {...SVG_PROPS}>
			<path d='M3 9a3 3 0 0 1 3-3h6.2a3 3 0 0 1 2.2 1L16 8.7h10a3 3 0 0 1 3 3V15H3V9Z' fill='#0e9f76' />
			<rect x='7' y='10.5' width='18' height='9' rx='1.5' fill='#eafff7' />
			<path d='M3 16a2.5 2.5 0 0 1 2.5-2.5h21A2.5 2.5 0 0 1 29 16v8a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-8Z' fill='#34d3a2' />
			<path d='m13.5 17.7-2.7 2.6 2.7 2.6M18.5 17.7l2.7 2.6-2.7 2.6' stroke='#fff' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' />
		</svg>
	);
}

function EducationIcon() {
	return (
		<svg {...SVG_PROPS}>
			<path d='M8 14.5v7c0 2.2 3.6 4 8 4s8-1.8 8-4v-7H8Z' fill='#4a5fd0' />
			<path d='M14.7 6.3a3 3 0 0 1 2.6 0l11.4 5.5a1 1 0 0 1 0 1.8l-11.4 5.5a3 3 0 0 1-2.6 0L3.3 13.6a1 1 0 0 1 0-1.8l11.4-5.5Z' fill='#7d90f5' />
			<path d='M16 12.7 27 14.5v6' stroke='#f2b33d' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round' />
			<circle cx='27' cy='22.5' r='2.2' fill='#f2b33d' />
		</svg>
	);
}

function CertificatesIcon() {
	return (
		<svg {...SVG_PROPS}>
			<path d='m10.5 17-3 10.2a.7.7 0 0 0 1 .8l3.5-1.6 2.1 2.9a.7.7 0 0 0 1.2-.2L18 19l-7.5-2Z' fill='#e0567a' />
			<path d='m21.5 17 3 10.2a.7.7 0 0 1-1 .8L20 26.4l-2.1 2.9a.7.7 0 0 1-1.2-.2L14 19l7.5-2Z' fill='#f2809c' />
			<circle cx='16' cy='12' r='9.5' fill='#f5b83d' />
			<circle cx='16' cy='12' r='6.5' fill='#ffd980' />
			<path d='m16 8.2 1.2 2.4 2.6.4-1.9 1.9.45 2.6L16 14.3l-2.35 1.2.45-2.6-1.9-1.9 2.6-.4L16 8.2Z' fill='#d98a12' />
		</svg>
	);
}

function AllProjectsIcon() {
	return (
		<svg {...SVG_PROPS}>
			<rect x='4' y='4' width='11' height='11' rx='3' fill='#34d3a2' />
			<rect x='17' y='4' width='11' height='11' rx='3' fill='#f5b83d' />
			<rect x='4' y='17' width='11' height='11' rx='3' fill='#7d90f5' />
			<rect x='17' y='17' width='11' height='11' rx='3' fill='#f2809c' />
		</svg>
	);
}

function BusinessIcon() {
	return (
		<svg {...SVG_PROPS}>
			<path d='M5 13h22v12a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V13Z' fill='#ffd9ae' />
			<path d='M6.6 4h18.8a2 2 0 0 1 1.9 1.4L29 11H3l1.7-5.6A2 2 0 0 1 6.6 4Z' fill='#d97a2b' />
			<path d='M3 11h6.5v2.75a3.25 3.25 0 0 1-6.5 0V11ZM16 11h6.5v2.75a3.25 3.25 0 0 1-6.5 0V11Z' fill='#f0a24b' />
			<path d='M9.5 11H16v2.75a3.25 3.25 0 0 1-6.5 0V11ZM22.5 11H29v2.75a3.25 3.25 0 0 1-6.5 0V11Z' fill='#ffc27d' />
			<path d='M13 21a3 3 0 0 1 6 0v7h-6v-7Z' fill='#b45f1b' />
		</svg>
	);
}

function AppsIcon() {
	return (
		<svg {...SVG_PROPS}>
			<rect x='3' y='5' width='22' height='18' rx='3.5' fill='#7d90f5' />
			<path d='M3 8.5A3.5 3.5 0 0 1 6.5 5h15A3.5 3.5 0 0 1 25 8.5V10H3V8.5Z' fill='#4a5fd0' />
			<rect x='6.5' y='13' width='8' height='2.2' rx='1.1' fill='#e4e9ff' />
			<rect x='6.5' y='17' width='5.5' height='2.2' rx='1.1' fill='#e4e9ff' />
			<rect x='17.5' y='12' width='11.5' height='17' rx='3' fill='#f2b33d' />
			<rect x='19.7' y='14.5' width='7.1' height='9.5' rx='1.2' fill='#fff3d6' />
			<circle cx='23.25' cy='26.5' r='1.2' fill='#fff3d6' />
		</svg>
	);
}

function WebsitesIcon() {
	return (
		<svg {...SVG_PROPS}>
			<circle cx='16' cy='16' r='12.5' fill='#4db7f0' />
			<path d='M16 3.5c-7 6.5-7 18.5 0 25 7-6.5 7-18.5 0-25Z' fill='#a9e0fb' />
			<path d='M4.5 12h23M4.5 20h23M16 3.5v25' stroke='#1f86c4' strokeWidth='1.7' />
			<circle cx='16' cy='16' r='12.5' stroke='#1f86c4' strokeWidth='1.7' />
		</svg>
	);
}

function PackagesIcon() {
	return (
		<svg {...SVG_PROPS}>
			<path d='m16 3.5 11.5 6L16 15.5 4.5 9.5 16 3.5Z' fill='#f7a3b7' />
			<path d='M4.5 9.5 16 15.5v13l-10.4-5.4a2 2 0 0 1-1.1-1.8V9.5Z' fill='#f2809c' />
			<path d='M27.5 9.5 16 15.5v13l10.4-5.4a2 2 0 0 0 1.1-1.8V9.5Z' fill='#e0567a' />
			<path d='m10 6.6 11.5 6v4.2' stroke='#fff' strokeWidth='1.9' strokeLinecap='round' strokeLinejoin='round' />
		</svg>
	);
}

function LinkedInIcon() {
	return (
		<svg {...SVG_PROPS}>
			<rect x='2' y='2' width='28' height='28' rx='8' fill='#0a66c2' />
			<circle cx='10.2' cy='10' r='2' fill='#fff' />
			<path d='M10.2 14.5v8.3M15.5 22.8v-8.3M15.5 18.3c0-2.3 1.5-3.8 3.5-3.8s3.2 1.4 3.2 3.8v4.5' stroke='#fff' strokeWidth='3' strokeLinecap='round' />
		</svg>
	);
}

function GitHubIcon() {
	return (
		<svg {...SVG_PROPS}>
			<rect x='2' y='2' width='28' height='28' rx='8' fill='#4b5563' />
			<path transform='translate(6.4 6.4) scale(.8)' d='M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12' fill='#fff' />
		</svg>
	);
}

function MailIcon() {
	return (
		<svg {...SVG_PROPS}>
			<rect x='2' y='2' width='28' height='28' rx='8' fill='#e0567a' />
			<rect x='7' y='10' width='18' height='12.5' rx='2.5' fill='#fff' />
			<path d='m8 11.5 6.7 5.3a2.1 2.1 0 0 0 2.6 0l6.7-5.3' stroke='#f2809c' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' />
		</svg>
	);
}

// The contact icons sit on the green panel, so they use white and mint with a yellow accent.
function EmailIcon() {
	return (
		<svg {...SVG_PROPS}>
			<rect x='3' y='6.5' width='26' height='19.5' rx='4' fill='#fff' />
			<path d='m4 24.5 9.5-8.5h5l9.5 8.5a4 4 0 0 1-3 1.5H7a4 4 0 0 1-3-1.5Z' fill='#d3f7ea' />
			<path d='M3.3 9A4 4 0 0 1 7 6.5h18A4 4 0 0 1 28.7 9l-10.6 8.7a3.3 3.3 0 0 1-4.2 0L3.3 9Z' fill='#9be8cd' />
			<circle cx='26' cy='7.5' r='4.5' fill='#ffd15c' />
		</svg>
	);
}

function PhoneIcon() {
	return (
		<svg {...SVG_PROPS}>
			<path d='M8.2 4.5 11 4a2 2 0 0 1 2.2 1.2l1.5 3.7a2 2 0 0 1-.6 2.3l-1.9 1.6a15 15 0 0 0 7 7l1.6-1.9a2 2 0 0 1 2.3-.6l3.7 1.5a2 2 0 0 1 1.2 2.2l-.5 2.8a3.5 3.5 0 0 1-3.8 2.9C13.4 25.6 6.4 18.6 5.3 8.3a3.5 3.5 0 0 1 2.9-3.8Z' fill='#fff' />
			<path d='M19 5.5A8.5 8.5 0 0 1 26.5 13M19 10a4 4 0 0 1 3 3' stroke='#ffd15c' strokeWidth='2.4' strokeLinecap='round' />
		</svg>
	);
}

function LocationIcon() {
	return (
		<svg {...SVG_PROPS}>
			<ellipse cx='16' cy='27.5' rx='8' ry='2.2' fill='#9be8cd' />
			<path d='M16 3a9.5 9.5 0 0 1 9.5 9.5c0 6-6.2 11.8-8.6 14.2a1.3 1.3 0 0 1-1.8 0c-2.4-2.4-8.6-8.2-8.6-14.2A9.5 9.5 0 0 1 16 3Z' fill='#fff' />
			<circle cx='16' cy='12.5' r='4.2' fill='#ffd15c' />
		</svg>
	);
}

function HoursIcon() {
	return (
		<svg {...SVG_PROPS}>
			<circle cx='16' cy='16' r='12.5' fill='#9be8cd' />
			<circle cx='16' cy='16' r='9.5' fill='#fff' />
			<path d='M16 10.5V16l3.7 2.3' stroke='#e5a50a' strokeWidth='2.6' strokeLinecap='round' strokeLinejoin='round' />
		</svg>
	);
}

function PaperPlaneArt() {
	return (
		<svg
			className='contact-plane'
			viewBox='0 0 260 150'
			fill='none'
			aria-hidden
		>
			<path
				d='M6 136c34 10 74 4 82-22s-22-36-30-16 24 34 58 18 44-34 60-46'
				stroke='#fff'
				strokeOpacity='.55'
				strokeWidth='2.5'
				strokeLinecap='round'
				strokeDasharray='1 9'
			/>
			<path d='M250 12 172 52l26 12 52-52Z' fill='#fff' />
			<path d='m250 12-52 52 26 26 26-78Z' fill='#d3f7ea' />
			<path d='m198 64 4 28 10-14-14-14Z' fill='#ffd15c' />
		</svg>
	);
}

export {
	AllProjectsIcon,
	AppsIcon,
	BusinessIcon,
	CertificatesIcon,
	EducationIcon,
	EmailIcon,
	ExperienceIcon,
	GitHubIcon,
	HoursIcon,
	LinkedInIcon,
	LocationIcon,
	MailIcon,
	PackagesIcon,
	PaperPlaneArt,
	PhoneIcon,
	ProjectsIcon,
	WebsitesIcon,
};
