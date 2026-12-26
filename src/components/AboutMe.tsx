import { BsCheck2All } from 'react-icons/bs';
import aboutShape from '../assets/images/icons/about-shape.svg';
import { SKILL_GROUPS } from '../constants/about';
import SectionTitle from './SectionTitle';
import SkillsOrbit from './SkillsOrbit';
import CONFIG from '../constants/config';

function AboutMe() {
	return (
		<section className='py-5 about-me-section' id='about'>
			<div className='shapes'>
				<img
					loading='lazy'
					className='networking-shape'
					src={aboutShape}
					alt='points-shape'
				/>
			</div>
			<div className='container'>
				<div className='row'>
					<div className='col-lg-6 my-5 order-2 order-lg-1 d-flex align-items-center'>
						<SkillsOrbit />
					</div>
					<div className='col-lg-6 my-5 my-md-3 order-1 order-lg-2'>
						<div className='wrapper' data-aos='fade-down'>
							<SectionTitle subtitle='Knowledge' title='About me' />

							<p className='text-muted mt-5 lead'>
								I&apos;m a full-stack developer from Egypt. For 5+ years
								I&apos;ve built web platforms for fintech, ERP, HR, logistics
								and e-commerce. I write the APIs in Node.js and NestJS, and the
								React and Next.js screens that use them. I&apos;ve also worked
								on a React Native app for shippers, and I&apos;m building Daftr,
								a desktop app for bookshops. I like code that the next person
								can open and understand.
							</p>
							<ul className='list-unstyled tech-feature-list mt-4'>
								{SKILL_GROUPS.map((group, index) => (
									<li
										className='py-1'
										data-aos='fade-up'
										// AOS only knows delays in steps of 50.
										data-aos-delay={index * 150}
										key={group.title}
									>
										<span className='icon icon-xs me-2 text-aurora'>
											<BsCheck2All className='fs-5' />
										</span>
										<span>
											<strong>{group.title}:</strong> {group.skills}
										</span>
									</li>
								))}
							</ul>
							<div className='mt-4 d-md-flex align-items-center'>
								<a
									className='runner-btn'
									href={CONFIG.urls.github}
									target='_blank'
									rel='noopener noreferrer'
								>
									<span></span>
									<span></span>
									<span></span>
									<span></span>
									View GitHub
								</a>
								<span className='d-block d-md-none'></span>
								<a
									className='bubbly-btn is-live mx-md-4 mx-0 mt-3 mt-md-0'
									href={CONFIG.urls.cv}
								>
									Download CV
								</a>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}

export default AboutMe;
