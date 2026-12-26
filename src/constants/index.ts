import { BiLogoPostgresql } from 'react-icons/bi';
import {
	FaBootstrap,
	FaGulp,
	FaNodeJs,
	FaNpm,
	FaReact,
	FaSass,
	FaUbuntu,
} from 'react-icons/fa';
import {
	SiAntdesign,
	SiApachekafka,
	SiBulma,
	SiChakraui,
	SiCss3,
	SiDocker,
	SiElectron,
	SiEslint,
	SiExpress,
	SiFigma,
	SiFirebase,
	SiGit,
	SiGithub,
	SiGitlab,
	SiGraphql,
	SiHtml5,
	SiJavascript,
	SiJest,
	SiJquery,
	SiJsonwebtokens,
	SiMarkdown,
	SiMongodb,
	SiMui,
	SiNestjs,
	SiNextdotjs,
	SiNginx,
	SiNx,
	SiPostcss,
	SiPrisma,
	SiPug,
	SiReactquery,
	SiRedux,
	SiSocketdotio,
	SiSwagger,
	SiTailwindcss,
	SiTypescript,
	SiRedis,
	SiYarn
} from 'react-icons/si';
import { TbBrandMantine } from 'react-icons/tb';

const LANGUAGES: Skill[] = [
	{
		title: 'HTML',
		icon: {
			name: SiHtml5,
			props: {
				fill: '#e54d26',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'html',
	},
	{
		title: 'CSS',
		icon: {
			name: SiCss3,
			props: {
				fill: '#3d8fc6',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'css',
	},
	{
		title: 'JavaScript',
		icon: {
			name: SiJavascript,
			props: {
				fill: '#f0db4f',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'javascript',
	},
	{
		title: 'jQuery',
		icon: {
			name: SiJquery,
			props: {
				fill: '#0769ad',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'jquery',
	},
	{
		title: 'Jest',
		icon: {
			name: SiJest,
			props: {
				fill: '#99425b',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'jest',
	},
	{
		title: 'React',
		icon: {
			name: FaReact,
			props: {
				fill: '#61dafb',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'react',
	},
	{
		title: 'PostCSS',
		icon: {
			name: SiPostcss,
			props: {
				fill: '#dd3a0a',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'postcss',
	},
	{
		title: 'TypeScript',
		icon: {
			name: SiTypescript,
			props: {
				fill: '#007acc',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'typescript',
	},
	{
		title: 'Bootstrap',
		icon: {
			name: FaBootstrap,
			props: {
				fill: '#7952b3',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'bootstrap',
	},
	{
		title: 'Chakra UI',
		icon: {
			name: SiChakraui,
			props: {
				fill: '#00d1b2',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'chakra.ui',
	},
	{
		title: 'Gulp',
		icon: {
			name: FaGulp,
			props: {
				fill: '#de4749',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'gulp',
	},
	{
		title: 'Bulma',
		icon: {
			name: SiBulma,
			props: {
				fill: '#00d1b2',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'bulma',
	},
	{
		title: 'Redux',
		icon: {
			name: SiRedux,
			props: {
				fill: '#764abc',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'redux',
	},
	{
		title: 'Sass',
		icon: {
			name: FaSass,
			props: {
				fill: '#ce6f9f',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'sass',
	},
	{
		title: 'Tailwind CSS',
		icon: {
			name: SiTailwindcss,
			props: {
				fill: '#38b2ac',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'tailwindcss',
	},
	{
		title: 'Pug',
		icon: {
			name: SiPug,
			props: {
				fill: '#a86454',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'pug',
	},
	{
		title: 'Material UI',
		icon: {
			name: SiMui,
			props: {
				fill: '#1c7fb6',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'materialui',
	},
	{
		title: 'Mantine',
		icon: {
			name: TbBrandMantine,
			props: {
				color: '#12b886',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'mantine',
	},
	{
		title: 'Ant Design',
		icon: {
			name: SiAntdesign,
			props: {
				fill: '#0d6fff',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'ant.design',
	},
	{
		title: 'Next.js',
		icon: {
			name: SiNextdotjs,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'next',
	},
	{
		title: 'Node.js',
		icon: {
			name: FaNodeJs,
			props: {
				fill: '#83cd29',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'nodejs',
	},
	{
		title: 'MongoDB',
		icon: {
			name: SiMongodb,
			props: {
				fill: '#439934',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'mongodb',
	},
	{
		title: 'GraphQL',
		icon: {
			name: SiGraphql,
			props: {
				fill: '#e434aa',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'graphql',
	},
	{
		title: 'Socket.io',
		icon: {
			name: SiSocketdotio,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'socketio',
	},
	{
		title: 'Prisma',
		icon: {
			name: SiPrisma,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'prisma',
	},
	{
		title: 'Express.js',
		icon: {
			name: SiExpress,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'express',
	},
	{
		title: 'NestJS',
		icon: {
			name: SiNestjs,
			props: {
				fill: '#e0234e',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'nestjs',
	},
	{
		title: 'Apache Kafka',
		icon: {
			name: SiApachekafka,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'kafka',
	},
	{
		title: 'Swagger',
		icon: {
			name: SiSwagger,
			props: {
				fill: '#49a32b',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'swagger',
	},
	{
		title: 'Firebase',
		icon: {
			name: SiFirebase,
			props: {
				fill: '#f5820d',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'firebase',
	},
	{
		title: 'JSON Web Tokens',
		icon: {
			name: SiJsonwebtokens,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'jwt',
	},
	{
		title: 'React Query',
		icon: {
			name: SiReactquery,
			props: {
				fill: '#ff4154',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'react-query',
	},
	{
		title: 'Nx',
		icon: {
			name: SiNx,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'nx',
	},
	{
		title: 'React Native',
		icon: {
			name: FaReact,
			props: {
				fill: '#61dafb',
				size: '1.5rem',
			},
		},
		variant: 'frontend',
		slug: 'react-native',
	},
	{
		title: 'PostgreSQL',
		icon: {
			name: BiLogoPostgresql,
			props: {
				fill: '#336791',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'postgresql',
	},
	{
		title: 'Redis',
		icon: {
			name: SiRedis,
			props: {
				fill: '#DC382D',
				size: '1.5rem',
			},
		},
		variant: 'backend',
		slug: 'redis',
	},
	{
		title: 'Electron',
		icon: {
			name: SiElectron,
			props: {
				fill: '#47848f',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'electron',
	},
	{
		title: 'Docker',
		icon: {
			name: SiDocker,
			props: {
				fill: '#2496ed',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'docker',
	},
	{
		title: 'Nginx',
		icon: {
			name: SiNginx,
			props: {
				fill: '#009639',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'nginx',
	},
	{
		title: 'npm',
		icon: {
			name: FaNpm,
			props: {
				fill: '#cb3837',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'npm',
	},
	{
		title: 'Markdown',
		icon: {
			name: SiMarkdown,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'markdown',
	},
	{
		title: 'Git',
		icon: {
			name: SiGit,
			props: {
				fill: '#f34f29',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'git',
	},
	{
		title: 'GitLab',
		icon: {
			name: SiGitlab,
			props: {
				fill: '#e24329',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'gitlab',
	},
	{
		title: 'GitHub',
		icon: {
			name: SiGithub,
			props: {
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'github',
	},
	{
		title: 'Ubuntu',
		icon: {
			name: FaUbuntu,
			props: {
				fill: '#dd4814',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'ubuntu',
	},
	{
		title: 'ESLint',
		icon: {
			name: SiEslint,
			props: {
				fill: '#4b32c3',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'eslint',
	},
	{
		title: 'Figma',
		icon: {
			name: SiFigma,
			props: {
				fill: '#f24e1e',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'figma',
	},
	{
		title: 'Yarn',
		icon: {
			name: SiYarn,
			props: {
				fill: '#2c8ebb',
				size: '1.5rem',
			},
		},
		variant: 'tool',
		slug: 'yarn',
	},
];

const FRONTEND_ICONS = LANGUAGES.filter(
	(skill) => skill.variant === 'frontend'
);

const BACKEND_ICONS = LANGUAGES.filter((skill) => skill.variant === 'backend');

const TOOLS_ICONS = LANGUAGES.filter((skill) => skill.variant === 'tool');

export { BACKEND_ICONS, FRONTEND_ICONS, LANGUAGES, TOOLS_ICONS };
