import { Suspense, lazy, useEffect } from 'react';
import BackToTop from '../components/BackToTop';
import { ThemeProvider } from '../context/theme';
import Footer from '../layout/Footer';
import Header from '../layout/Header';
import Navbar from '../layout/Navbar';

import 'bootstrap/dist/css/bootstrap.min.css';
import '../assets/scss/style.scss';

// Everything below the hero, so the first screen does not wait for it.
const Sections = lazy(() => import('./Sections'));

function App() {
	useEffect(() => {
		// Remove loading animation after content load
		document.body.classList.remove('load');
	}, []);

	return (
		<ThemeProvider>
			<Navbar />
			<BackToTop />
			<Header />

			<main>
				<Suspense fallback={<div className='vh-100' />}>
					<Sections />
				</Suspense>
			</main>

			<Footer />
		</ThemeProvider>
	);
}

export default App;
