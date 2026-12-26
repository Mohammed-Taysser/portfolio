import { AiFillHeart } from 'react-icons/ai';
import { GitHubIcon, LinkedInIcon, MailIcon } from '../components/ColorIcons';
import DeskArt from '../components/DeskArt';
import CONFIG from '../constants/config';

function Footer() {
	return (
		<footer className='site-footer'>
			<div className='container'>
				<DeskArt />
				<div className='footer-row'>
					<p className='mb-0'>
						&copy; 2021-{new Date().getFullYear()} Mohammed Taysser
					</p>
					<div className='footer-links'>
						<a
							href={CONFIG.urls.linkedin}
							target='_blank'
							rel='noopener noreferrer'
							aria-label='Visit my LinkedIn profile'
						>
							<LinkedInIcon />
						</a>
						<a
							href={CONFIG.urls.github}
							target='_blank'
							rel='noopener noreferrer'
							aria-label='Visit my GitHub profile'
						>
							<GitHubIcon />
						</a>
						<a
							href={`mailto:${CONFIG.emails.gmail}`}
							aria-label='Send me an email'
						>
							<MailIcon />
						</a>
					</div>
					<p className='footer-made mb-0'>
						Built with <AiFillHeart className='heart-icon' /> and coffee
					</p>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
