import { Tooltip } from 'bootstrap';
import { useEffect, useRef, useState } from 'react';
import { FiFolder } from 'react-icons/fi';
import { QUALIFICATION_PROJECTS } from '../constants/qualifications';
import { FreelanceTimeline } from './TimelineItem';

const FREELANCE = 'Freelance';
const OTHER = 'Other';

function toMonths(date: string): number {
	if (date === 'Present') return Number.MAX_SAFE_INTEGER;
	// A bare year has no month and counts as its December.
	const [year, month = 12] = date.split('/').reverse().map(Number);
	return year * 12 + month;
}

function byNewest(a: FreelanceItem, b: FreelanceItem): number {
	const [startA, endA = startA] = a.date.split(' – ').map(toMonths);
	const [startB, endB = startB] = b.date.split(' – ').map(toMonths);
	return endB - endA || startB - startA;
}

function groupByClient(items: FreelanceItem[]): [string, FreelanceItem[]][] {
	const clients = new Map<string, FreelanceItem[]>();
	items.forEach((item) => {
		clients.set(item.client, [...(clients.get(item.client) ?? []), item]);
	});

	const all = [...clients];
	const shared = all.filter(([, projects]) => projects.length > 1);
	const single = all.filter(([, projects]) => projects.length === 1);

	const groups = [
		...shared.filter(([client]) => client !== FREELANCE),
		...shared.filter(([client]) => client === FREELANCE),
	];
	if (single.length > 0) {
		groups.push([OTHER, single.flatMap(([, projects]) => projects)]);
	}

	return groups.map(([client, projects]) => [
		client,
		[...projects].sort(byNewest),
	]);
}

const GROUPS = groupByClient(QUALIFICATION_PROJECTS);

function ProjectsByClient() {
	const [activeClient, setActiveClient] = useState(GROUPS[0]?.[0]);
	const listRef = useRef<HTMLDivElement>(null);
	const activeProjects =
		GROUPS.find(([client]) => client === activeClient)?.[1] ?? [];

	useEffect(() => {
		const icons = listRef.current?.querySelectorAll(
			'[data-bs-toggle="tooltip"]'
		);
		// Bootstrap throws if a tooltip is disposed during its fade.
		const tooltips = [...(icons ?? [])].map(
			(icon) => new Tooltip(icon, { animation: false })
		);

		return () => tooltips.forEach((tooltip) => tooltip.dispose());
	}, [activeClient]);

	return (
		<>
			<div
				className='filter-buttons-container client-filters'
				role='group'
				aria-label='Filter projects by company'
			>
				{GROUPS.map(([client, projects]) => (
					<button
						key={client}
						className={`bg-underline ${client === activeClient ? 'active' : ''}`}
						aria-pressed={client === activeClient}
						onClick={() => setActiveClient(client)}
						type='button'
					>
						{client} ({projects.length})
					</button>
				))}
			</div>

			<div className='timeline' ref={listRef}>
				{activeProjects.map((item) => (
					<FreelanceTimeline
						item={item}
						icon={FiFolder}
						hideClient={activeClient !== OTHER}
						key={`${item.client}-${item.project}`}
					/>
				))}
			</div>
		</>
	);
}

export default ProjectsByClient;
