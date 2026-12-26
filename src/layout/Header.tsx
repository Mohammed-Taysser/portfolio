import Typewriter from 'typewriter-effect';
import {
	GitHubIcon,
	LinkedInIcon,
	MailIcon,
} from '../components/ColorIcons';
import GeometricShape from '../components/GeometricShape';
import NpmPackagesBg from '../components/NpmPackagesBg';
import CONFIG from '../constants/config';

const ROLES = [
	'Full-Stack Developer',
	'React & Next.js Developer',
	'Node.js & NestJS Developer',
];

const REDUCED_MOTION = window.matchMedia(
	'(prefers-reduced-motion: reduce)'
).matches;

function Header() {
	return (
		<header className='hero-header' id='home'>
			<NpmPackagesBg />
			<div className='container position-relative hero-content'>
				<div className='row justify-content-center align-content-center align-items-center'>
					<div className='col-md-6 col-xl-7 my-3'>
						<div className=''>
							<h1 className='fw-bold display-4 main-heading'>
								<span className='hero-tag' aria-hidden='true'>
									&lt;
								</span>
								Hi{' '}
								<span className='hero-tag' aria-hidden='true'>
									/&gt;
								</span>
								<br />
								I&apos;m{' '}
								<span className='hovered bg-underline'>Mohammed Taysser</span>
							</h1>
							<p className='hero-role fw-bold'>
								<span className='visually-hidden'>Full-Stack Developer</span>
								<span aria-hidden='true'>
									{REDUCED_MOTION ? ROLES[0] : (
										<Typewriter
											options={{
												strings: ROLES,
												autoStart: true,
												loop: true,
												delay: 45,
												deleteSpeed: 25,
											}}
										/>
									)}
								</span>
							</p>
							<p className='hero-intro'>
								I&apos;ve spent 5+ years building fintech, ERP and logistics
								platforms, backend and frontend.
							</p>
							<div className='d-flex flex-wrap align-items-center gap-4 mt-4'>
								<a className='bubbly-btn' href='#projects'>
									View projects
								</a>
								<a className='bg-underline hovered fw-bold' href={CONFIG.urls.cv}>
									Download CV
								</a>
							</div>
							<div className='row px-0 mt-4 g-1'>
								<div className='col-auto'>
									<a
										className='hero-link'
										href={CONFIG.urls.linkedin}
										target='_blank'
										title='linkedin'
										rel='noopener noreferrer'
										aria-label='Visit my LinkedIn profile'
									>
										<LinkedInIcon />
									</a>
								</div>
								<div className='col-auto'>
									<a
										className='hero-link'
										href={CONFIG.urls.github}
										target='_blank'
										rel='noopener noreferrer'
										title='github'
										aria-label='Visit my GitHub profile'
									>
										<GitHubIcon />
									</a>
								</div>
								<div className='col-auto'>
									<a
										className='hero-link'
										href={`mailto:${CONFIG.emails.gmail}`}
										title='gmail'
										aria-label='Send me an email'
									>
										<MailIcon />
									</a>
								</div>
							</div>
						</div>
					</div>
					<div className='col-md-6 col-xl-5 my-3'>
						<GeometricShape />
					</div>
				</div>
			</div>
		</header>
	);
}

export default Header;
