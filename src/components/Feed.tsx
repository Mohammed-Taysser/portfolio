import Autoplay from 'embla-carousel-autoplay';
import useEmblaCarousel from 'embla-carousel-react';
import { useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { FEEDS } from '../constants/feeds';
import CircleAnimation from './CircleAnimation';
import SectionTitle from './SectionTitle';
import SingleFeed from './SingleFeed';

const SORTED_FEEDS = [...FEEDS].sort(
	(a, b) => b.publishAt.getTime() - a.publishAt.getTime()
);

function createPlugins() {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return [];

	return [
		Autoplay({
			delay: 5000,
			stopOnInteraction: false,
			stopOnMouseEnter: true,
			stopOnFocusIn: true,
		}),
	];
}

function Feed() {
	const [plugins] = useState(createPlugins);
	const [viewportRef, embla] = useEmblaCarousel(
		{ align: 'start', loop: true },
		plugins
	);

	return (
		<section className='my-blogs py-5' id='blogs'>
			<div className='container my-5'>
				<SectionTitle center title='My Blogs' subtitle='Feeds' />

				<div className='blog-bar mt-5'>
					<p className='mb-0'>
						<strong>{FEEDS.length} articles</strong> on backend, databases and JavaScript
					</p>
					<div className='blog-arrows'>
						<button
							type='button'
							onClick={() => embla?.scrollPrev()}
							aria-label='Previous article'
						>
							<FiChevronLeft />
						</button>
						<button
							type='button'
							onClick={() => embla?.scrollNext()}
							aria-label='Next article'
						>
							<FiChevronRight />
						</button>
					</div>
				</div>

				<div className='blog-viewport' ref={viewportRef}>
					<ul className='blog-track'>
						{SORTED_FEEDS.map((feed) => (
							<li className='blog-slide' key={feed.url}>
								<SingleFeed feed={feed} />
							</li>
						))}
					</ul>
				</div>
			</div>
			<CircleAnimation />
		</section>
	);
}

export default Feed;
