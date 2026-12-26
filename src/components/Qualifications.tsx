import { useState } from 'react';
import { HiOutlineAcademicCap } from 'react-icons/hi';
import { HiOutlineBriefcase } from 'react-icons/hi2';
import { FiAward } from 'react-icons/fi';
import {
	EDUCATION,
	EXPERIENCE,
	CERTIFICATES,
} from '../constants/qualifications';
import {
	CertificatesIcon,
	EducationIcon,
	ExperienceIcon,
	ProjectsIcon,
} from './ColorIcons';
import ProjectsByClient from './ProjectsByClient';
import SectionTitle from './SectionTitle';
import {
	ExperienceTimeline,
	EducationTimeline,
	CertificateTimeline,
} from './TimelineItem';

type Tab = 'experience' | 'projects' | 'education' | 'certificates';

const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
	{
		key: 'experience',
		label: 'Experience',
		icon: <ExperienceIcon />,
	},
	{
		key: 'projects',
		label: 'Projects',
		icon: <ProjectsIcon />,
	},
	{
		key: 'education',
		label: 'Education',
		icon: <EducationIcon />,
	},
	{
		key: 'certificates',
		label: 'Certificates',
		icon: <CertificatesIcon />,
	},
];

function Qualifications() {
	const [activeTab, setActiveTab] = useState<Tab>('experience');

	return (
		<section className='qualifications py-5' id='qualifications'>
			<div className='container my-5'>
				<SectionTitle center subtitle='Journey' title='Qualifications' />

				<div
					className='tab-panel mt-5'
					role='group'
					aria-label='Qualification sections'
				>
					{TABS.map((tab) => (
						<button
							key={tab.key}
							className='tab-segment'
							aria-pressed={activeTab === tab.key}
							onClick={() => setActiveTab(tab.key)}
							type='button'
						>
							{tab.icon}
							<span className='tab-label'>{tab.label}</span>
						</button>
					))}
				</div>

				{activeTab === 'projects' ? (
					<ProjectsByClient />
				) : (
					<div className='timeline'>
						{activeTab === 'experience' &&
							EXPERIENCE.map((item) => (
								<ExperienceTimeline
									item={item}
									icon={HiOutlineBriefcase}
									key={item.company}
								/>
							))}

						{activeTab === 'education' &&
							EDUCATION.map((item) => (
								<EducationTimeline
									item={item}
									icon={HiOutlineAcademicCap}
									key={`${item.degree}-${item.university}`}
								/>
							))}

						{activeTab === 'certificates' &&
							CERTIFICATES.map((item) => (
								<CertificateTimeline
									item={item}
									icon={FiAward}
									key={`${item.title}-${item.issuer}`}
								/>
							))}
					</div>
				)}
			</div>
		</section>
	);
}

export default Qualifications;
