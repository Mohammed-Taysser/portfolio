const EDUCATION: EducationItem[] = [
	{
		degree: 'Bachelor\'s degree in Computer Science',
		university: 'Al-Azhar University, Faculty of Science',
		department: 'Pure Mathematics and Computer Science',
		grade: 'Very Good',
		date: '10/2017 – 06/2021',
		location: 'Egypt, Cairo',
	},
];

const EXPERIENCE: ExperienceItem[] = [
	{
		company: 'Muthmer Capital',
		companyUrl: 'https://www.muthmercapital.com/',
		location: 'Egypt, Giza (Sheikh Zayed)',
		roles: [
			{
				role: 'Full-Stack Developer',
				type: 'Full-Time',
				from: '08/2026',
				to: 'Present',
				description:
					'Building a stock research platform for the Saudi market with Next.js, NestJS and Kafka. I work on the backend services, the investor app and the admin dashboard.',
			},
		],
	},
	{
		company: 'Shaghafna - شغفنا',
		companyUrl: 'https://shaghafna.com/',
		location: 'Egypt',
		roles: [
			{
				role: 'Senior Full-Stack Developer',
				type: 'Part-Time',
				from: '10/2026',
				to: 'Present',
				description:
					'I build the backend of a platform where people show a project or a talent and get offers from investors and companies. I also work on the web app and the admin area.',
			},
		],
	},
	{
		company: 'Cairo Tech',
		location: 'Egypt, Cairo',
		roles: [
			{
				role: 'Full-Stack Developer',
				type: 'Part-Time',
				from: '10/2024',
				to: '01/2027',
				description:
					'I own the frontends of the company\'s staffing, SMS marketing and legal AI products, built with Next.js, TypeScript and Apollo GraphQL. I also work with the team on backend design and APIs.',
			},
		],
	},
	{
		company: 'Dynamic Business Solution',
		companyUrl: 'https://dynamiceg.com/',
		location: 'Egypt, Cairo',
		roles: [
			{
				role: 'Senior Software Engineer',
				type: 'Full-Time',
				from: '10/2025',
				to: '07/2026',
				description:
					'Led the frontend and mentored junior developers. Worked on the ERP, HR, POS and logistics platforms, mostly on code structure, shared components and speed.',
			},
			{
				role: 'Software Engineer',
				type: 'Full-Time',
				from: '10/2023',
				to: '09/2025',
				description:
					'Built the user interfaces of the HR and POS systems, with responsive layouts and simple, clear flows.',
			},
		],
	},
	{
		company: 'Shuhna - شُحنه',
		companyUrl: 'https://shuhna.co/',
		location: 'Egypt, Cairo',
		roles: [
			{
				role: 'Software Engineer',
				type: 'Part-Time',
				from: '02/2024',
				to: '09/2024',
				description:
					'Built and maintained the shipping system and its React Native app for shippers. Also improved the dashboard and automated the email templates.',
			},
		],
	},
	{
		company: 'Logic Designs',
		companyUrl: 'https://www.logic-designs.com/',
		location: 'Egypt, Cairo',
		roles: [
			{
				role: 'Frontend Developer',
				type: 'Part-Time',
				from: '05/2022',
				to: '10/2023',
				description:
					'Developed and maintained client websites and dashboards. Built forms with client-side validation.',
			},
			{
				role: 'Frontend Developer',
				type: 'Full-Time',
				from: '11/2021',
				to: '03/2022',
				description:
					'Designed and maintained websites with React and vanilla JavaScript.',
			},
		],
	},
];

const QUALIFICATION_PROJECTS: FreelanceItem[] = [
	{
		project: 'Shaghafna - شغفنا',
		url: 'https://shaghafna.com/',
		client: 'Shaghafna',
		tags: ['nodejs', 'express', 'typescript', 'postgresql', 'prisma', 'redis', 'next', 'react-query', 'tailwindcss'],
		date: '10/2026 – Present',
		description:
			'Platform that connects project owners and job seekers with investors and companies. Built the accounts, projects, job offers, payments and admin permissions.',
	},
	{
		project: 'ShiftSwap',
		url: 'https://shift-swap.com/',
		client: 'Cairo Tech',
		tags: ['next', 'typescript', 'graphql', 'ant.design', 'sass', 'firebase'],
		date: '12/2024 – 01/2027',
		description:
			'Shift scheduling for employers and workers. Added pooled-overtime shifts, activity logs, a notification center and PWA push notifications.',
	},
	{
		project: 'HapiGig',
		client: 'Cairo Tech',
		tags: ['next', 'typescript', 'graphql', 'ant.design', 'sass'],
		date: '10/2026 – 01/2027',
		description:
			'Staffing platform that matches workers with employers. Upgraded the client to Next.js 16, React 18 and Apollo Client 3.',
	},
	{
		project: 'Agentic Law',
		client: 'Cairo Tech',
		tags: ['next', 'typescript', 'graphql', 'ant.design', 'tailwindcss'],
		date: '06/2026 – 01/2027',
		description:
			'AI case summaries for law firms. Built the portal: OneDrive case picker, live agent activity and approval of agent actions.',
	},
	{
		project: 'SMS Reviews',
		client: 'Cairo Tech',
		tags: ['next', 'typescript', 'graphql', 'ant.design', 'tailwindcss'],
		date: '03/2026 – 01/2027',
		description:
			'Multi-tenant SMS campaigns and customer feedback. Built the client portal: dashboard, contacts import, scheduling and feedback conversations.',
	},
	{
		project: 'Nova ERP',
		url: 'https://erpdynamic.com/',
		client: 'Dynamic',
		tags: ['react', 'typescript', 'ant.design', 'tailwindcss'],
		date: '04/2025 – 07/2026',
		description:
			'Modular ERP covering sales, purchase, warehouse, accounts, HR and attendance. Each customer gets only the modules they need, with role-based permissions, real-time notifications and Arabic/English layouts.',
	},
	{
		project: 'Nova HR',
		url: 'https://novahrs.com/',
		client: 'Dynamic',
		tags: ['react', 'redux', 'materialui', 'sass'],
		date: '10/2023 – 07/2026',
		description:
			'HR and payroll suite. Built the organization chart, training and assessment modules, attendance reports with PDF and Excel export, and real-time notifications.',
	},
	{
		project: 'Trust Delivery',
		url: 'https://trust4delivery.com/',
		client: 'Dynamic',
		tags: ['react', 'typescript', 'ant.design', 'tailwindcss', 'sass'],
		date: '10/2024 – 07/2026',
		description:
			'Delivery management for stores and riders. Built order dispatching, trips, batch order creation, store analytics and Excel reports.',
	},
	{
		project: 'Dynamic SaaS',
		client: 'Dynamic',
		tags: ['react', 'typescript', 'ant.design', 'tailwindcss'],
		date: '02/2026 – 03/2026',
		description:
			'Multi-tenant SaaS front end with public product pages, onboarding, a module marketplace, customer workspaces and an admin area.',
	},
	{
		project: 'QP Express',
		client: 'Dynamic',
		tags: ['react', 'redux', 'materialui', 'bootstrap', 'socketio', 'firebase'],
		date: '11/2024 – 10/2025',
		description:
			'Shipping operations dashboard. Added WhatsApp shipper groups, faster order and customer lists, collect requests and revenue reports.',
	},
	{
		project: 'Insta Express & RTX',
		client: 'Dynamic',
		tags: ['react', 'redux', 'materialui', 'bootstrap', 'socketio', 'firebase'],
		date: '03/2025 – 07/2025',
		description:
			'Courier admin and customer portals. Added collection reports, treasury transfers, courier assignment, hub management and Excel export.',
	},
	{
		project: 'Ben Salman',
		client: 'Dynamic',
		tags: ['react', 'typescript', 'redux', 'ant.design', 'tailwindcss', 'sass'],
		date: '11/2023 – 05/2024',
		description:
			'Ordering app with a product menu, cart, checkout and live order status.',
	},
	{
		project: 'Ramy Ashour Academy',
		url: 'https://www.ramyashouracademy.com/',
		client: 'Logic Designs',
		tags: ['react', 'typescript', 'ant.design', 'tailwindcss', 'sass'],
		date: '10/2024 – 11/2024',
		description:
			'Web portal for squash training. Built the landing page, the course dashboard and the student progress pages.',
	},
	{
		project: 'PTSWare',
		client: 'PTS-Ware',
		tags: ['react', 'redux', 'materialui'],
		date: '08/2023 – 12/2023',
		description:
			'Point-of-sale app with live appointments, a product catalog and invoices. Added a timer for each active order and made the data grid faster.',
	},
	{
		project: 'NasNav',
		client: 'NasNav',
		tags: ['react', 'bootstrap', 'ant.design', 'sass'],
		date: '09/2022 – 10/2022',
		description:
			'Large e-commerce marketplace in React, with Google Maps, image carousels, video chat and detailed filters.',
	},
	{
		project: 'Admin Coffee',
		client: 'Freelance',
		tags: ['react', 'typescript', 'tailwindcss', 'ant.design'],
		date: '06/2023 – 09/2023',
		description:
			'Admin dashboard with Azure sign-in, charts, drag and drop, several languages and tests.',
	},
	{
		project: 'Rosine',
		client: 'Freelance',
		tags: ['react', 'nodejs', 'mongodb', 'express', 'bootstrap', 'redux'],
		date: '03/2022 – 05/2022',
		description:
			'Online store on the MERN stack, with a cart, product reviews, PayPal payments and an admin dashboard.',
	},
	{
		project: 'Jeel - جيل',
		url: 'https://www.jeel.net/en',
		client: 'Freelance',
		tags: ['react', 'typescript', 'materialui', 'sass'],
		date: '09/2023 – 11/2023',
		description:
			'Dashboard for a Saudi company. Refined the UI, fixed responsive issues, and updated the interface from Figma prototypes.',
	},
	{
		project: 'Takenshot',
		client: 'Freelance',
		tags: ['bootstrap'],
		date: '2021',
		description:
			'Photography portfolio website built with Bootstrap.',
	},
	{
		project: 'Mokambo POS',
		url: 'https://www.mokamboegypt.com/',
		client: 'Dynamic',
		tags: ['react', 'typescript', 'ant.design', 'tailwindcss', 'sass', 'docker'],
		date: '07/2024 – 02/2025',
		description:
			'POS for a café and restaurant, with live checkout, draft invoices and a theme for each branch, deployed with Docker. Built the saved sessions and the user roles.',
	},
	{
		project: "What's Ad",
		client: 'Dynamic',
		tags: ['react', 'typescript', 'ant.design', 'tailwindcss', 'sass'],
		date: '03/2025 – 03/2025',
		description:
			'App for sending WhatsApp ads in bulk, with account management, progress tracking and Excel import.',
	},
	{
		project: 'Jolie Stores',
		client: 'Dynamic',
		tags: ['next', 'typescript', 'materialui', 'tailwindcss', 'sass'],
		date: '05/2024 – 05/2025',
		description:
			'Small, fast online store made for guest checkout and same-day orders. Shoppers can browse categories and see each product\'s variants and stock.',
	},
];

const CERTIFICATES: CertificateItem[] = [
	{
		title: 'Entry-Level Cybersecurity Training',
		issuer: 'Cybrary',
		issued: 'Jan 2024',
		credentialId: 'CC-a9cdb54a-eef0-4897-b567-25fd16c47006',
		credentialUrl:
			'https://app.cybrary.it/courses/api/certificate/CC-a9cdb54a-eef0-4897-b567-25fd16c47006/view',
	},
	{
		title: 'Wireshark Basics',
		issuer: 'Cybrary',
		issued: 'Jan 2024',
		credentialId: 'CC-71228364-03be-4d49-a002-c60b48a85329',
		credentialUrl:
			'https://app.cybrary.it/courses/api/certificate/CC-71228364-03be-4d49-a002-c60b48a85329/view',
	},
	{
		title: 'Network Reference Models',
		issuer: 'Cybrary',
		issued: 'Jan 2024',
		credentialId: 'CC-19613544-c0f5-4221-9907-3650dfc2652b',
		credentialUrl:
			'https://app.cybrary.it/courses/api/certificate/CC-19613544-c0f5-4221-9907-3650dfc2652b/view',
	},
	{
		title: 'Cyber Security',
		issuer: 'Information Technology Institute (ITI)',
		issued: 'Oct 2021',
		credentialUrl:
			'https://drive.google.com/file/d/1V9nyQFP8aOmQRP3GnZf0Hu3Z5cs0YjFW/view?usp=drivesdk',
	},
	{
		title: 'Backend Certificate',
		issuer: 'Al-Azhar CEIT',
		issued: 'Oct 2020',
		credentialId: 'B330362',
		credentialUrl:
			'https://drive.google.com/file/d/1Uv5vnztuQ0EitLfd01-Odr5fuOjaek72/view?usp=drivesdk',
	},
	{
		title: 'Frontend Certificate',
		issuer: 'Al-Azhar CEIT',
		issued: 'Sep 2020',
		credentialId: 'B330430',
		credentialUrl:
			'https://drive.google.com/file/d/1UrDKqSmrx5x_OjDwTxZCYm4WzWPTZKZM/view?usp=drivesdk',
	},
	{
		title: 'Full-Stack Development Track',
		issuer: 'Udacity',
		issued: 'Apr 2020',
		credentialId: 'FXRDNVJM',
		credentialUrl:
			'https://s3-us-west-2.amazonaws.com/udacity-printer/production/certificates/53dc33b2-8c00-4961-a61c-cfa770c4f9da.pdf',
	},
	{
		title: 'Introduction to HTML5',
		issuer: 'Coursera',
		issued: 'Apr 2020',
		credentialId: 'GV2DMVMH7U45',
		credentialUrl:
			'https://www.coursera.org/account/accomplishments/verify/GV2DMVMH7U45',
	},
	{
		title: 'Introduction to CSS3',
		issuer: 'Coursera',
		issued: 'May 2020',
		credentialId: 'TRZMFAMGQ8UT',
		credentialUrl:
			'https://www.coursera.org/account/accomplishments/verify/TRZMFAMGQ8UT',
	},
];

export { EDUCATION, EXPERIENCE, QUALIFICATION_PROJECTS, CERTIFICATES };
