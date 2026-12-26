/// <reference types="vite/client" />
declare module 'mixitup';

type ThemeLabel = 'dark' | 'light';

interface ThemeContextType {
	theme: ThemeLabel;
	setTheme: (theme: ThemeLabel) => void;
	toggleTheme: () => void;
}

type ProjectTags =
	| 'html'
	| 'css'
	| 'javascript'
	| 'jquery'
	| 'jest'
	| 'react'
	| 'postcss'
	| 'typescript'
	| 'bootstrap'
	| 'chakra.ui'
	| 'gulp'
	| 'bulma'
	| 'redux'
	| 'sass'
	| 'tailwindcss'
	| 'pug'
	| 'materialui'
	| 'mantine'
	| 'ant.design'
	| 'next'
	| 'nodejs'
	| 'mongodb'
	| 'graphql'
	| 'socketio'
	| 'prisma'
	| 'express'
	| 'nestjs'
	| 'kafka'
	| 'electron'
	| 'swagger'
	| 'firebase'
	| 'react-query'
	| 'nx'
	| 'jwt'
	| 'react-native'
	| 'postgresql'
	| 'redis'
	| 'docker'
	| 'nginx'
	| 'npm'
	| 'markdown'
	| 'git'
	| 'gitlab'
	| 'github'
	| 'ubuntu'
	| 'eslint'
	| 'figma'
	| 'yarn';

type MixItUpProjectFilter =
	| 'business-project'
	| 'app-project'
	| 'website-project'
	| 'package-project';

interface GalleryImage {
	src: string;
	caption: string;
}

interface SingleProject {
	title: string;
	info: string;
	img: string;
	filter: MixItUpProjectFilter;
	urls: {
		github?: string;
		demo?: string;
	};
	demoLabel?: string;
	tags: ProjectTags[];
	gallery?: GalleryImage[];
}

interface SectionTitleProps {
	title: string;
	subtitle: string;
	className?: string;
	center?: boolean;
}

interface ProjectFilterTab {
	filter: MixItUpProjectFilter;
	label: string;
}

interface SingleFeed {
	title: string;
	info: string;
	img: string;
	url: string;
	publishAt: Date;
	provider: 'Dev.to' | 'Medium';
}

interface Skill {
	title: string;
	slug: string;
	icon: {
		name: import('react-icons').IconType;
		props: Record<string, unknown>;
	};
	variant: 'frontend' | 'backend' | 'tool';
}

interface CertificateItem {
	title: string;
	issuer: string;
	issued: string;
	credentialId?: string;
	credentialUrl?: string;
}

interface EducationItem {
	degree: string;
	university: string;
	department: string;
	grade: string;
	date: string;
	location: string;
}

interface FreelanceItem {
	project: string;
	url?: string;
	client: string;
	tags: ProjectTags[];
	date: string;
	description: string;
}

interface ExperienceRole {
	role: string;
	type: 'Full-Time' | 'Part-Time';
	from: string;
	to: string;
	description: string;
}

interface ExperienceItem {
	company: string;
	companyUrl?: string;
	location: string;
	roles: ExperienceRole[];
}
