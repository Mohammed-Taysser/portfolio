import circle from '../assets/images/projects/bg-project-circle.webp';
import driller from '../assets/images/projects/bg-project-driller.webp';
import gym from '../assets/images/projects/bg-project-gym.webp';
import paperCuts from '../assets/images/projects/bg-project-paperCuts.webp';
import sadat from '../assets/images/projects/bg-project-sadat.webp';
import shuhna from '../assets/images/projects/bg-project-shuhna.webp';
import tline from '../assets/images/projects/bg-project-tline.webp';
import tubeInfo from '../assets/images/projects/bg-project-tube-info.webp';
import masr3 from '../assets/images/projects/bg-project-masr3.webp';
import mongizz from '../assets/images/projects/bg-project-mongizz.webp';
import nft from '../assets/images/projects/bg-project-nft.webp';
import daftr from '../assets/images/projects/bg-project-daftr.webp';
import shaghafna from '../assets/images/projects/bg-project-shaghafna.webp';
import shiftswap from '../assets/images/projects/bg-project-shiftswap.webp';
import officehut from '../assets/images/projects/bg-project-officehut.webp';
import { CIRCLE_GALLERY, DAFTR_GALLERY, SHUHNA_GALLERY } from './galleries';

const FILTERS: ProjectFilterTab[] = [
	{ filter: 'business-project', label: 'Business' },
	{ filter: 'app-project', label: 'Apps' },
	{ filter: 'website-project', label: 'Websites' },
	{ filter: 'package-project', label: 'Packages' },
];

const PROJECTS: SingleProject[] = [
	{
		title: 'Daftr - دَفتر',
		info: 'Desktop point-of-sale and shop management for bookshops and stationery shops in Egypt. Works with no internet, keeps an encrypted local database with automatic backups, and speaks Arabic and English.',
		img: daftr,
		urls: {
			demo: 'https://daftr-landing.vercel.app/en/',
		},
		demoLabel: 'Visit website',
		tags: ['electron', 'react', 'typescript', 'tailwindcss'],
		filter: 'business-project',
		gallery: DAFTR_GALLERY,
	},
	{
		title: 'Shaghafna - شغفنا',
		info: 'You show your project or your talent, and investors and companies send you their offers directly, with no commission. Opening soon in Egypt.',
		img: shaghafna,
		urls: {
			demo: 'https://shaghafna.com/',
		},
		demoLabel: 'Visit website',
		tags: ['nodejs', 'express', 'postgresql', 'prisma', 'redis', 'next', 'typescript', 'tailwindcss'],
		filter: 'business-project',
	},
	{
		title: 'masr3 - مُسْرِع',
		info: 'Backend for a ride and parcel app like inDrive. You offer a fare, drivers accept it or ask for more, and you pick one. A side project I am still working on.',
		img: masr3,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/masr3',
		},
		tags: ['nestjs', 'typescript', 'kafka', 'postgresql', 'redis', 'docker', 'nx', 'swagger'],
		filter: 'app-project',
	},
	{
		title: 'officehut',
		info: 'A small, paper-flavoured UI kit for dashboards and back-office apps, published on npm. Plain CSS with a few kilobytes of optional JavaScript and typed React components.',
		img: officehut,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/officehut',
			demo: 'https://officehut.vercel.app/',
		},
		tags: ['react', 'typescript', 'npm'],
		filter: 'package-project',
	},
	{
		title: 'ShiftSwap',
		info: 'Shift scheduling platform for employers and workers, built with the Cairo Tech team. My work includes pooled-overtime shifts, activity logs, a notification center and PWA push notifications.',
		img: shiftswap,
		urls: {
			demo: 'https://shift-swap.com/',
		},
		demoLabel: 'Visit website',
		tags: ['next', 'typescript', 'graphql', 'ant.design', 'sass'],
		filter: 'business-project',
	},
	{
		title: 'Shuhna',
		info: 'Shipping platform for online stores in Egypt. Merchants create orders, track deliveries and follow their wallet, while the admin team manages couriers and routes.',
		img: shuhna,
		urls: {
			demo: 'https://shuhna.co/',
		},
		tags: ['next', 'typescript', 'sass', 'ant.design', 'tailwindcss'],
		filter: 'business-project',
		gallery: SHUHNA_GALLERY,
	},
	{
		title: 'NFT',
		info: 'NFT marketplace interface with live auctions, collections, search and wallet connection pages. Built with Next.js and Chakra UI on sample data.',
		img: nft,
		urls: {
			demo: 'https://nft-xi-two.vercel.app/',
			github: 'https://github.com/Mohammed-Taysser/nft',
		},
		tags: ['next', 'typescript', 'sass', 'chakra.ui', 'tailwindcss'],
		filter: 'app-project',
	},
	{
		title: 'Circle',
		info: 'Social network with a news feed, direct messages, groups, an events calendar and an admin dashboard. Supports several languages and dark mode.',
		img: circle,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/circle',
			demo: 'https://circle-react.vercel.app/',
		},
		tags: ['react', 'typescript', 'sass', 'mantine', 'tailwindcss'],
		filter: 'app-project',
		gallery: CIRCLE_GALLERY,
	},
	{
		title: 'Golds GYM',
		info: 'Exercise library where you browse workouts by body part, equipment and target muscle. Built with Redux Toolkit and Material UI.',
		img: gym,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/gym',
			demo: 'https://gym-fitness-react.vercel.app/',
		},
		tags: ['react', 'typescript', 'materialui', 'redux', 'postcss'],
		filter: 'app-project',
	},
	{
		title: 'PaperCuts',
		info: 'Full-stack bookstore. A React shop with orders, wishlist and events, backed by its own Express and MongoDB REST API with JWT authentication.',
		img: paperCuts,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/paperCuts',
			demo: 'https://papercuts.vercel.app/',
		},
		tags: ['react', 'redux', 'bootstrap', 'sass', 'nodejs', 'express', 'mongodb', 'jwt'],
		filter: 'app-project',
	},
	{
		title: 'Driller',
		info: 'Website for a construction company with services and project pages. Available in several languages, including right-to-left layouts.',
		img: driller,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/driller',
			demo: 'https://driller.vercel.app/',
		},
		tags: ['react', 'bootstrap', 'typescript', 'sass'],
		filter: 'website-project',
	},
	{
		title: 'Tline',
		info: 'Zero-dependency React component that shows the history of CSS tools and frameworks as a timeline, with tag and year filters and dark mode.',
		img: tline,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/tline',
			demo: 'https://www.npmjs.com/package/tline',
		},
		demoLabel: 'View on npm',
		tags: ['react', 'npm', 'typescript'],
		filter: 'package-project',
	},
	{
		title: 'Tube-Info',
		info: 'Command-line tool that exports the details of a YouTube video or a whole playlist to a JSON or CSV file.',
		img: tubeInfo,
		urls: {
			github: 'https://github.com/Mohammed-Taysser/tube-info',
			demo: 'https://www.npmjs.com/package/tube-info',
		},
		demoLabel: 'View on npm',
		tags: ['nodejs', 'npm'],
		filter: 'package-project',
	},
	{
		title: 'Mongizz',
		info: 'Marketing site for a website builder that helps small businesses launch online quickly, in Arabic and English.',
		img: mongizz,
		urls: {
			demo: 'https://mongizz.com/',
		},
		tags: ['bootstrap', 'jquery', 'javascript'],
		filter: 'website-project',
	},
	{
		title: 'SADAT.VIP',
		info: 'Site for software tools aimed at civil engineers, with program pages, gift codes, giveaways and release countdowns.',
		img: sadat,
		urls: {
			demo: 'https://sadat.vip/',
		},
		tags: ['bootstrap', 'sass', 'pug'],
		filter: 'website-project',
	},
];

export { FILTERS, PROJECTS };
