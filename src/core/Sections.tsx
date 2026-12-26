import AOS from 'aos';
import { ScrollSpy, Tooltip } from 'bootstrap';
import { useEffect } from 'react';
import AboutMe from '../components/AboutMe';
import Contact from '../components/Contact';
import Feed from '../components/Feed';
import Projects from '../components/Projects';
import Qualifications from '../components/Qualifications';

import 'aos/dist/aos.css';

function Sections() {
	useEffect(() => {
		AOS.init({
			// Global settings:
			disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
			startEvent: 'DOMContentLoaded',
			initClassName: 'aos-init',
			animatedClassName: 'aos-animate',
			useClassNames: false,
			disableMutationObserver: false,
			debounceDelay: 50,
			throttleDelay: 99,
			// Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
			offset: 120,
			delay: 0,
			duration: 600,
			easing: 'ease',
			once: true,
			mirror: true,
			anchorPlacement: 'top-bottom',
		});

		document
			.querySelectorAll('[data-bs-toggle="tooltip"]')
			.forEach((element) => {
				// Hover only: a click leaves focus on the button, which would keep the tip open.
				const tooltip = new Tooltip(element, { trigger: 'hover' });
				if (element.matches('button')) {
					// On touch the tip opens just after the tap, so close it a moment later.
					element.addEventListener('click', () =>
						setTimeout(() => tooltip.hide())
					);
				}
			});

		// This chunk mounts after the page loads, so both missed the sections.
		ScrollSpy.getOrCreateInstance(document.body).refresh();
		if (window.location.hash) {
			document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
		}
	}, []);

	return (
		<>
			<AboutMe />
			<Qualifications />
			<Projects />
			<Contact />
			<Feed />
		</>
	);
}

export default Sections;
