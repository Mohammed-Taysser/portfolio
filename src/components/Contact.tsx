import { useState } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import { IoMdCheckmark } from 'react-icons/io';
import contactUsBG from '../assets/images/background/contact-us-bg.svg';
import CONFIG from '../constants/config';
import { EmailIcon, HoursIcon, LocationIcon, PaperPlaneArt, PhoneIcon } from './ColorIcons';
import SectionTitle from './SectionTitle';

const CONTACT_DETAILS = [
	{
		Icon: EmailIcon,
		label: 'Email',
		value: CONFIG.emails.gmail,
		href: `mailto:${CONFIG.emails.gmail}`,
	},
	{
		Icon: PhoneIcon,
		label: 'Phone',
		value: '+201015081861',
		href: 'tel:+201015081861',
	},
	{
		Icon: LocationIcon,
		label: 'Address',
		value: 'Egypt, Ad Daqahliyah, Markaz Meet Ghamr',
	},
	{ Icon: HoursIcon, label: 'Working hours', value: '8 a.m. - 10 p.m.' },
];

function Contact() {
	const [isSuccess, setIsSuccess] = useState(false);
	const [hasError, setHasError] = useState(false);
	const [isLoading, setIsLoading] = useState(false);
	const [formInfo, setFormInfo] = useState({
		name: '',
		email: '',
		message: '',
		phone: '',
		subject: '',
	});

	const onInputChange = (
		evt: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
	) => {
		// `required` accepts a value made only of spaces.
		const isBlank = evt.target.value !== '' && !evt.target.value.trim();
		evt.target.setCustomValidity(isBlank ? 'Please write something here.' : '');

		setFormInfo({
			...formInfo,
			[evt.target.name]: evt.target.value,
		});
	};

	const onFormSubmit = async (evt: React.FormEvent<HTMLFormElement>) => {
		evt.preventDefault();

		setIsSuccess(false);
		setHasError(false);

		// People never see this field, so only a bot fills it in.
		if (new FormData(evt.currentTarget).get('website')) {
			setIsSuccess(true);
			return;
		}

		const templateParams = {
			from_name: formInfo.name.trim(),
			to_name: 'Mohammed Taysser',
			phone: formInfo.phone.trim(),
			email: formInfo.email.trim(),
			message: formInfo.message.trim(),
			subject: formInfo.subject.trim(),
			source: window.location.href,
		};

		const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
		const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
		const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

		if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
			console.error('Missing EmailJS env variables');
			setHasError(true);
			return;
		}

		setIsLoading(true);

		try {
			// Loaded on demand: the library reads localStorage as soon as it loads.
			const { default: emailjs } = await import('@emailjs/browser');
			await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, {
				publicKey: PUBLIC_KEY,
			});

			setIsSuccess(true);
			setFormInfo({
				name: '',
				email: '',
				message: '',
				phone: '',
				subject: '',
			});
		} catch (err) {
			console.error('Contact form failed', err);
			setHasError(true);
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<section className='contact-me py-5' id='contact-me'>
			<div className='container my-5'>
				<SectionTitle center title='Contact Me' subtitle='Thanks' />

				<div className='contact-card mt-5'>
					<div
						className='contact-details'
						style={{ backgroundImage: `url(${contactUsBG})` }}
					>
						<PaperPlaneArt />
						<h3 className='h4 fw-bold mb-2'>Let&apos;s talk</h3>
						<p className='contact-intro mb-4'>
							Have a project or a role in mind? Reach me here, or send a message
							with the form.
						</p>
						<ul className='list-unstyled mb-0'>
							{CONTACT_DETAILS.map(({ Icon, label, value, href }) => {
								const content = (
									<>
										<Icon />
										<span>
											<span className='contact-label'>{label}</span>
											<span className='contact-value'>{value}</span>
										</span>
									</>
								);
								return (
									<li key={label}>
										{href ? (
											<a className='contact-item' href={href}>
												{content}
											</a>
										) : (
											<div className='contact-item'>{content}</div>
										)}
									</li>
								);
							})}
						</ul>
					</div>

					<form className='contact-form' onSubmit={onFormSubmit}>
						<h3 className='h4 fw-bold mb-4'>Send me a message</h3>

						<fieldset disabled={isLoading}>
							<input
								className='contact-website'
								name='website'
								type='text'
								tabIndex={-1}
								autoComplete='off'
								aria-hidden='true'
							/>
						<div className='row'>
							<div className='col-sm-6 mb-3'>
								<label className='form-label' htmlFor='contact-name'>
									Name
								</label>
								<input
									id='contact-name'
									autoComplete='name'
									placeholder='Your full name'
									name='name'
									required
									value={formInfo.name}
									type='text'
									className='form-control'
									onChange={onInputChange}
								/>
							</div>

							<div className='col-sm-6 mb-3'>
								<label className='form-label' htmlFor='contact-email'>
									Email
								</label>
								<input
									id='contact-email'
									autoComplete='email'
									placeholder='you@example.com'
									name='email'
									type='email'
									value={formInfo.email}
									onChange={onInputChange}
									required
									className='form-control'
								/>
							</div>

							<div className='col-sm-6 mb-3'>
								<label className='form-label' htmlFor='contact-subject'>
									Subject
								</label>
								<input
									id='contact-subject'
									placeholder='What is it about?'
									name='subject'
									type='text'
									value={formInfo.subject}
									onChange={onInputChange}
									required
									className='form-control'
								/>
							</div>

							<div className='col-sm-6 mb-3'>
								<label className='form-label' htmlFor='contact-phone'>
									Phone (optional)
								</label>
								<input
									id='contact-phone'
										pattern='[0-9+\(\) \-]{7,20}'
										title='7 to 20 digits. Spaces, +, - and brackets are fine.'
									autoComplete='tel'
									placeholder='+20 100 000 0000'
									name='phone'
									type='tel'
									onChange={onInputChange}
									value={formInfo.phone}
									className='form-control'
								/>
							</div>

							<div className='col-12 mb-3'>
								<label className='form-label' htmlFor='contact-message'>
									Message
								</label>
								<textarea
									id='contact-message'
									placeholder='Tell me about the project or the role'
									name='message'
									required
									rows={4}
									value={formInfo.message}
									onChange={onInputChange}
									className='form-control'
								/>
							</div>

							<div className='col-12 mb-3'>
								{isSuccess && (
									<div
										className='alert alert-success d-flex gap-2 align-items-center'
										role='alert'
									>
										<IoMdCheckmark size={20} />
										<div>
											Thank you for your message, I will get back to you as soon
											as possible
										</div>
									</div>
								)}

								{hasError && (
									<div
										className='alert alert-danger gap-2 d-flex align-items-center'
										role='alert'
									>
										<FiAlertTriangle size={20} />
										<div>
											Your message could not be sent. Please try again, or email
											me directly at {CONFIG.emails.gmail}
										</div>
									</div>
								)}
								<button
									className='bubbly-btn'
									disabled={isLoading}
									type='submit'
								>
									{isLoading ? (
										<>
											<span
												className='spinner-border spinner-border-sm'
												aria-hidden='true'
											></span>
											<span role='status' className='mx-2'>
												Loading...
											</span>
										</>
									) : (
										<span>Send message</span>
									)}
								</button>
							</div>
						</div>
						</fieldset>
					</form>
				</div>
			</div>
		</section>
	);
}

export default Contact;
