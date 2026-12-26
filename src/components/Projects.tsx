import mixitup from 'mixitup';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FILTERS, PROJECTS } from '../constants/projects';
import {
	AllProjectsIcon,
	AppsIcon,
	BusinessIcon,
	PackagesIcon,
	WebsitesIcon,
} from './ColorIcons';
import ProjectGallery from './ProjectGallery';
import SingleProject from './SingleProject';
import SectionTitle from './SectionTitle';

const FILTER_ICONS: Record<MixItUpProjectFilter, () => JSX.Element> = {
	'business-project': BusinessIcon,
	'app-project': AppsIcon,
	'website-project': WebsitesIcon,
	'package-project': PackagesIcon,
};

const FILTER_TABS = [
	{
		label: 'All',
		selector: 'all',
		Icon: AllProjectsIcon,
		count: PROJECTS.length,
	},
	...FILTERS.map(({ filter, label }) => ({
		label,
		selector: `.${filter}`,
		Icon: FILTER_ICONS[filter],
		count: PROJECTS.filter((project) => project.filter === filter).length,
	})),
];

function Projects() {
	const filterRef = useRef<HTMLDivElement>(null);
	const [activeFilter, setActiveFilter] = useState('all');
	const [galleryProject, setGalleryProject] = useState<SingleProject | null>(
		null
	);
	const onGalleryClosed = useCallback(() => setGalleryProject(null), []);

	useEffect(() => {
		if (filterRef.current) {
			// The default queue drops fast clicks, which leaves the wrong tab active.
			mixitup(filterRef.current, { animation: { queueLimit: 20 } });
		}
	}, []);

	return (
		<section className='my-projects py-5' id='projects'>
			<div className='container my-5' ref={filterRef}>
				<SectionTitle center subtitle='Projects' title='My Projects' />
				<div className='mt-5'>
					<div
						className='tab-panel tab-panel-wide'
						role='group'
						aria-label='Filter projects by type'
					>
						{FILTER_TABS.map((tab) => (
							<button
								className='tab-segment'
								type='button'
								data-filter={tab.selector}
								aria-pressed={activeFilter === tab.selector}
								onClick={() => setActiveFilter(tab.selector)}
								key={tab.selector}
							>
								<tab.Icon />
								<span className='tab-label'>{tab.label}</span>
								<span className='tab-count'>
									{tab.count} {tab.count === 1 ? 'project' : 'projects'}
								</span>
							</button>
						))}
					</div>
					<div className='row justify-content-center align-items-stretch'>
						{PROJECTS.map((project, index) => (
							<div
								className={`col-lg-4 col-md-6 my-3 mix ${project.filter}`}
								data-order={index}
								key={project.title}
							>
								<SingleProject
									project={project}
									onOpenGallery={setGalleryProject}
								/>
							</div>
						))}
					</div>
				</div>
			</div>
			<ProjectGallery project={galleryProject} onClosed={onGalleryClosed} />
		</section>
	);
}

export default Projects;
