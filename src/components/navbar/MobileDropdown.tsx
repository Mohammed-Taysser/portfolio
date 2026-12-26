import { forwardRef } from 'react';
import CONFIG from '../../constants/config';
import { NAVIGATION } from '../../constants/navbar';
import DarkModeBtn from './DarkModeBtn';

const MobileDropdown = forwardRef<HTMLDivElement, { onNavigate: () => void }>(
	({ onNavigate }, ref) => {
		return (
			<div className='mobile-dropdown' id='mobile-menu' ref={ref}>
				<div className='nav-content'>
					<ul className='nav-list'>
						{NAVIGATION.map((link) => (
							<li className='nav-list-item' key={link.href}>
								<a
									href={`#${link.href}`}
									title={link.title}
									onClick={onNavigate}
								>
									{link.label}
								</a>
							</li>
						))}

						<li className='nav-list-item'>
							<a href={CONFIG.urls.cv} onClick={onNavigate}>
								Download CV
							</a>
						</li>

						<li className='nav-list-item'>
							<div className='ps-5 pt-2'>
								<DarkModeBtn noTooltip />
							</div>
						</li>
					</ul>
				</div>
			</div>
		);
	}
);
MobileDropdown.displayName = 'MobileDropdown';

export default MobileDropdown;
