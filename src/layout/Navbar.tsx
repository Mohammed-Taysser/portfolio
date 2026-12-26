import { useEffect, useRef, useState } from 'react';
import favicon from '../assets/images/icons/favicon-full.png';
import whiteFavicon from '../assets/images/icons/favicon-white.png';
import Hamburger from '../components/SVG/navbar/Hamburger';
import MobileDropdown from '../components/navbar/MobileDropdown';
import Navigation from '../components/navbar/Navigation';
import { UseThemeContext } from '../context/theme';

function Navbar() {
	const { theme } = UseThemeContext();
	const dropdownWrapperRef = useRef<HTMLDivElement>(null);
	const dropdownToggleRef = useRef<HTMLButtonElement>(null);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [navbarScroll, setNavbarScroll] = useState(false);

	const setMenu = (open: boolean) => {
		document.body.classList.toggle('mobile-menu-active', open);
		setIsMenuOpen(open);
	};

	useEffect(() => {
		const onClickOutside = (evt: MouseEvent) => {
			const target = evt.target as Node;
			if (
				!dropdownWrapperRef.current?.contains(target) &&
				!dropdownToggleRef.current?.contains(target)
			) {
				setMenu(false);
			}
		};

		const onKeyDown = (evt: KeyboardEvent) => {
			const isOpen = document.body.classList.contains('mobile-menu-active');
			if (evt.key !== 'Escape' || !isOpen) return;
			setMenu(false);
			dropdownToggleRef.current?.focus();
		};

		const onWindowScroll = () => {
			if (window.innerWidth > 768) {
				setNavbarScroll(document.documentElement.scrollTop > 200);
			}
		};

		document.addEventListener('click', onClickOutside);
		document.addEventListener('keydown', onKeyDown);
		window.addEventListener('scroll', onWindowScroll);

		return () => {
			document.removeEventListener('click', onClickOutside);
			document.removeEventListener('keydown', onKeyDown);
			window.removeEventListener('scroll', onWindowScroll);
		};
	}, []);

	return (
		<nav
			className={`navbar navbar-expand-lg navbar-light bg-light ${
				navbarScroll ? 'scrolled' : ''
			} nice-shadow fixed-top`}
		>
			<div className='container position-relative'>
				<a className='navbar-brand' href='#home' title='homepage'>
					<img
						src={theme === 'light' ? favicon : whiteFavicon}
						alt='Mohammed Taysser'
						height='70px'
						width='124px'
						loading='lazy'
					/>
				</a>

				<button
					className='navbar-toggler'
					type='button'
					aria-label='Toggle navigation'
					aria-expanded={isMenuOpen}
					aria-controls='mobile-menu'
					onClick={() => setMenu(!isMenuOpen)}
					ref={dropdownToggleRef}
				>
					<Hamburger className={isMenuOpen ? 'active' : ''} />
				</button>

				<div className='collapse navbar-collapse' id='js-navbar-tabs-id'>
					<Navigation />
				</div>

				<MobileDropdown
					ref={dropdownWrapperRef}
					onNavigate={() => setMenu(false)}
				/>
			</div>
		</nav>
	);
}

export default Navbar;
