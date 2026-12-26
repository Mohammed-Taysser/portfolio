import { IconType } from 'react-icons';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { HiOutlineBriefcase } from 'react-icons/hi2';
import { LANGUAGES } from '../constants';

function parseDate(dateStr: string): Date {
	if (dateStr === 'Present') return new Date();
	const [month, year] = dateStr.split('/');
	return new Date(parseInt(year), parseInt(month) - 1);
}

function isCurrent(role: ExperienceRole): boolean {
	if (role.to === 'Present') return true;
	const [month, year] = role.to.split('/').map(Number);
	// Month is 1-based here, so this is the first day after the last month.
	return new Date() < new Date(year, month);
}

// Both the first and the last month count, and a job that is still running counts up to today.
function countMonths(from: string, to: string): number {
	const now = new Date();
	const start = parseDate(from);
	const end = parseDate(to) > now ? now : parseDate(to);
	const years = end.getFullYear() - start.getFullYear();

	return Math.max(years * 12 + end.getMonth() - start.getMonth() + 1, 1);
}

function formatDuration(months: number): string {
	const yrs = Math.floor(months / 12);
	const mos = months % 12;

	return [
		yrs > 0 && `${yrs} yr${yrs > 1 ? 's' : ''}`,
		mos > 0 && `${mos} mo${mos > 1 ? 's' : ''}`,
	]
		.filter(Boolean)
		.join(' ');
}

function calcDuration(from: string, to: string): string {
	return formatDuration(countMonths(from, to));
}

function formatDate(from: string, to: string): string {
	return `${from} – ${to}`;
}

function totalDuration(roles: ExperienceRole[]): string {
	return formatDuration(
		roles.reduce((total, role) => total + countMonths(role.from, role.to), 0)
	);
}

function CompanyName(props: { item: ExperienceItem }) {
	const { company, companyUrl } = props.item;

	if (!companyUrl) return <>{company}</>;

	return (
		<a
			href={companyUrl}
			target='_blank'
			rel='noopener noreferrer'
			className='text-aurora text-decoration-none bg-underline'
		>
			{company}
		</a>
	);
}

function CurrentBadge() {
	return (
		<span className='current-badge'>
			<span className='current-dot' />
			Current
		</span>
	);
}

function ExperienceTimeline(props: { item: ExperienceItem; icon?: IconType }) {
	const { item } = props;
	const Icon = props.icon || HiOutlineBriefcase;
	const hasPromotion = item.roles.length > 1;

	const role = item.roles[0];
	const current = isCurrent(role);

	if (!hasPromotion) {
		return (
			<div className='timeline-item' data-aos='fade-up'>
				<div className='timeline-content nice-shadow p-4 rounded-3'>
					<Icon className='timeline-decoration' />
					<div className='d-flex justify-content-between align-items-center mb-1 timeline-header'>
						<h3 className='fw-bold mb-0 h6'>{role.role}</h3>
						<span className='badge bg-aurora'>{role.type}</span>
					</div>
					<p className='text-aurora mb-2'>
						<CompanyName item={item} />
					</p>
					<p className='text-muted small mb-2'>{role.description}</p>
					<div className='d-flex flex-wrap align-items-center gap-3 text-muted small'>
						{current && <CurrentBadge />}
						<span>
							<FiCalendar className='me-1' />
							{formatDate(role.from, role.to)} · {calcDuration(role.from, role.to)}
						</span>
						<span>
							<FiMapPin className='me-1' />
							{item.location}
						</span>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className='timeline-item' data-aos='fade-up'>
			<div className='timeline-content nice-shadow p-4 rounded-3'>
				<Icon className='timeline-decoration' />
				<div className='d-flex justify-content-between align-items-center mb-2 timeline-header'>
					<p className='text-aurora mb-0 fw-bold'>
						<CompanyName item={item} />
					</p>
					<span className='text-muted small'>{totalDuration(item.roles)}</span>
				</div>
				<div className='d-flex flex-wrap align-items-center gap-3 text-muted small mb-3'>
					{current && <CurrentBadge />}
					<span>
						<FiMapPin className='me-1' />
						{item.location}
					</span>
				</div>

				<div className='promotion-track'>
					{item.roles.map((r, index) => (
						<div
							className={`promotion-role ${index === 0 ? 'promotion-current' : ''}`}
							key={`${r.role}-${r.from}`}
						>
							<div className='d-flex justify-content-between align-items-center mb-1 promotion-role-header'>
								<h3 className='fw-bold mb-0 h6'>{r.role}</h3>
								<span className='badge bg-aurora'>{r.type}</span>
							</div>
							<p className='text-muted small mb-1'>
								<FiCalendar className='me-1' />
								{formatDate(r.from, r.to)} · {calcDuration(r.from, r.to)}
							</p>
							<p className='text-muted small mb-0'>{r.description}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

function EducationTimeline(props: { item: EducationItem; icon?: IconType }) {
	const { item } = props;
	const Icon = props.icon || HiOutlineBriefcase;

	return (
		<div className='timeline-item' data-aos='fade-up'>
			<div className='timeline-content nice-shadow p-4 rounded-3'>
				<Icon className='timeline-decoration' />
				<h3 className='fw-bold mb-1 h6'>{item.degree}</h3>
				<p className='text-aurora mb-2'>{item.university}</p>
				<p className='text-muted small mb-1'>
					Department: {item.department}
				</p>
				<p className='text-muted small mb-2'>
					Grade: <span className='badge bg-aurora'>{item.grade}</span>
				</p>
				<div className='d-flex gap-3 text-muted small'>
					<span>
						<FiCalendar className='me-1' />
						{item.date}
					</span>
					<span>
						<FiMapPin className='me-1' />
						{item.location}
					</span>
				</div>
			</div>
		</div>
	);
}

function FreelanceTimeline(props: {
	item: FreelanceItem;
	icon?: IconType;
	hideClient?: boolean;
}) {
	const { item, hideClient } = props;
	const Icon = props.icon || HiOutlineBriefcase;

	return (
		<div className='timeline-item' data-aos='fade-up'>
			<div className='timeline-content nice-shadow p-4 rounded-3'>
				<Icon className='timeline-decoration' />
				<div className='d-flex justify-content-between align-items-center mb-1 timeline-header'>
					<h3 className='fw-bold mb-0 h6'>
						{item.url ? (
							<a
								href={item.url}
								target='_blank'
								rel='noopener noreferrer'
								className='text-aurora text-decoration-none bg-underline'
							>
								{item.project}
							</a>
						) : (
							item.project
						)}
					</h3>
					{!hideClient && (
						<span className='badge bg-aurora'>{item.client}</span>
					)}
				</div>
				<div className='d-flex flex-wrap gap-2 mb-2'>
					{item.tags.map((tag) => {
						const skill = LANGUAGES.find((lang) => lang.slug === tag);
						if (!skill) return null;
						return (
							<span
								key={tag}
								data-bs-toggle='tooltip'
								role='img'
								data-bs-placement='top'
								title={skill.title}
								aria-label={skill.title}
								className='timeline-skill-icon'
							>
								<skill.icon.name {...skill.icon.props} aria-hidden size='1rem' />
							</span>
						);
					})}
				</div>
				<p className='text-muted small mb-2'>{item.description}</p>
				<div className='d-flex flex-wrap gap-3 text-muted small'>
					<span>
						<FiCalendar className='me-1' />
						{item.date}
					</span>
				</div>
			</div>
		</div>
	);
}

function CertificateTimeline(props: { item: CertificateItem; icon?: IconType }) {
	const { item } = props;
	const Icon = props.icon || HiOutlineBriefcase;

	return (
		<div className='timeline-item' data-aos='fade-up'>
			<div className='timeline-content nice-shadow p-4 rounded-3'>
				<Icon className='timeline-decoration' />
				<h3 className='fw-bold mb-1 h6'>{item.title}</h3>
				<p className='text-aurora small mb-1'>{item.issuer}</p>
				<p className='text-muted small mb-2'>
					<FiCalendar className='me-1' />
					Issued {item.issued}
				</p>
				{item.credentialUrl && (
					<a
						href={item.credentialUrl}
						target='_blank'
						rel='noopener noreferrer'
						className='text-aurora text-decoration-none bg-underline small'
					>
						Show credential
					</a>
				)}
			</div>
		</div>
	);
}

export { ExperienceTimeline, EducationTimeline, FreelanceTimeline, CertificateTimeline };
