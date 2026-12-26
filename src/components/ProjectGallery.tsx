import { Modal } from 'bootstrap';
import useEmblaCarousel from 'embla-carousel-react';
import { useEffect, useRef, useState } from 'react';
import { FiChevronLeft, FiChevronRight, FiMaximize2, FiX } from 'react-icons/fi';

function GallerySlides(props: {
	title: string;
	images: GalleryImage[];
	onClose: () => void;
}) {
	const { title, images, onClose } = props;
	const [viewportRef, embla] = useEmblaCarousel({ loop: true });
	const thumbsRef = useRef<HTMLDivElement>(null);
	const [active, setActive] = useState(0);

	useEffect(() => {
		if (!embla) return;

		const onSelect = () => setActive(embla.selectedScrollSnap());
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'ArrowLeft') embla.scrollPrev();
			if (event.key === 'ArrowRight') embla.scrollNext();
		};

		embla.on('select', onSelect);
		document.addEventListener('keydown', onKeyDown);
		return () => {
			embla.off('select', onSelect);
			document.removeEventListener('keydown', onKeyDown);
		};
	}, [embla]);

	useEffect(() => {
		thumbsRef.current?.children[active]?.scrollIntoView({
			block: 'nearest',
			inline: 'center',
		});
	}, [active]);

	return (
		<div className='modal-content'>
			<div className='gallery-header'>
				<div className='gallery-heading'>
					<h2 className='h5 fw-bold mb-0' id='gallery-title'>
						{title}
					</h2>
					<p className='gallery-caption small mb-0' aria-live='polite'>
						{images[active].caption}
					</p>
				</div>
				<span className='gallery-counter small'>
					{active + 1} / {images.length}
				</span>
				<a
					className='gallery-icon-btn'
					href={images[active].src}
					target='_blank'
					rel='noopener noreferrer'
					aria-label='Open full-size image'
				>
					<FiMaximize2 />
				</a>
				<button
					className='gallery-icon-btn'
					type='button'
					onClick={onClose}
					aria-label='Close gallery'
				>
					<FiX />
				</button>
			</div>

			<div className='gallery-stage'>
				<div className='gallery-viewport' ref={viewportRef}>
					<div className='gallery-track'>
						{images.map((image, index) => (
							<div
								className='gallery-slide'
								key={image.src}
								aria-hidden={index !== active}
							>
								<img
									src={image.src}
									alt={`${title}: ${image.caption}`}
									draggable={false}
								/>
							</div>
						))}
					</div>
				</div>
				<button
					className='gallery-arrow gallery-arrow-prev'
					type='button'
					onClick={() => embla?.scrollPrev()}
					aria-label='Previous image'
				>
					<FiChevronLeft />
				</button>
				<button
					className='gallery-arrow gallery-arrow-next'
					type='button'
					onClick={() => embla?.scrollNext()}
					aria-label='Next image'
				>
					<FiChevronRight />
				</button>
			</div>

			<div className='gallery-thumbs' ref={thumbsRef}>
				{images.map((image, index) => (
					<button
						className={`gallery-thumb ${index === active ? 'is-active' : ''}`}
						type='button'
						key={image.src}
						onClick={() => embla?.scrollTo(index)}
						aria-label={`Show ${image.caption}`}
						aria-current={index === active}
					>
						<img src={image.src} alt='' />
					</button>
				))}
			</div>
		</div>
	);
}

function ProjectGallery(props: {
	project: SingleProject | null;
	onClosed: () => void;
}) {
	const { project, onClosed } = props;
	const modalRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		const element = modalRef.current;
		if (!element) return;

		const modal = new Modal(element);
		const onHidden = () => {
			onClosed();
			triggerRef.current?.focus();
		};

		element.addEventListener('hidden.bs.modal', onHidden);
		return () => {
			element.removeEventListener('hidden.bs.modal', onHidden);
			modal.dispose();
		};
	}, [onClosed]);

	useEffect(() => {
		if (!project || !modalRef.current) return;
		triggerRef.current = document.activeElement as HTMLElement | null;
		Modal.getInstance(modalRef.current)?.show();
	}, [project]);

	const close = () =>
		modalRef.current && Modal.getInstance(modalRef.current)?.hide();

	return (
		<div
			className='modal fade project-gallery'
			ref={modalRef}
			tabIndex={-1}
			aria-labelledby='gallery-title'
			aria-hidden='true'
		>
			<div className='modal-dialog modal-xl modal-dialog-centered modal-fullscreen-md-down'>
				{project?.gallery && (
					<GallerySlides
						key={project.title}
						title={project.title}
						images={project.gallery}
						onClose={close}
					/>
				)}
			</div>
		</div>
	);
}

export default ProjectGallery;
