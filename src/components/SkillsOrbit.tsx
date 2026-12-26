import { FiCode } from 'react-icons/fi';
import { LANGUAGES } from '../constants';

// Core stack only, from the centre outwards. The full list lives in LANGUAGES.
const RINGS: { name: string; skills: ProjectTags[] }[] = [
	{ name: 'inner', skills: ['react', 'next', 'typescript', 'nodejs'] },
	{
		name: 'middle',
		skills: ['nestjs', 'graphql', 'mongodb', 'postgresql', 'tailwindcss'],
	},
	{
		name: 'outer',
		skills: ['kafka', 'redis', 'docker', 'prisma', 'firebase', 'electron'],
	},
];

const SIZES = [42, 46, 50, 54];

function getSize(index: number): number {
	// Shuffle-like distribution using prime multiplier
	return SIZES[(index * 3 + 1) % SIZES.length];
}

function SkillsOrbit() {
	return (
		<div className='skills-orbit' data-aos='fade-up'>
			<div className='orbit-center'>
				<FiCode size={28} color='#fff' />
			</div>

			{RINGS.map((ring, ringIndex) => (
				<div className={`orbit-ring orbit-ring-${ring.name}`} key={ring.name}>
					{ring.skills.map((slug, i) => {
						const skill = LANGUAGES.find((language) => language.slug === slug);
						if (!skill) return null;
						const size = getSize(i + ringIndex);
						return (
							<div
								key={slug}
								className='orbit-item'
								style={
									{
										'--angle': `${(360 / ring.skills.length) * i}deg`,
										'--size': `${size}px`,
									} as React.CSSProperties
								}
								title={skill.title}
								role='img'
								aria-label={skill.title}
							>
								<div className='orbit-icon'>
									<skill.icon.name
										{...skill.icon.props}
										aria-hidden
										size={`${size * 0.6}px`}
									/>
								</div>
							</div>
						);
					})}
				</div>
			))}
		</div>
	);
}

export default SkillsOrbit;
