export const en = {
	common: {
		siteName: 'VYTL Works',
		skipToContent: 'Skip to content',
	},
	nav: {
		label: 'Main',
		home: 'VYTL Works home',
		openMenu: 'Open menu',
		closeMenu: 'Close menu',
		language: 'Language',
		darkTheme: 'Dark theme',
		technology: 'Technology',
		product: 'Product',
		team: 'Team',
		about: 'About',
		blog: 'Blog',
	},
	footer: {
		subsidiary: 'VYTL Works BV is a wholly owned subsidiary of MetaMaterial Works BV.',
		contact: 'Contact',
		contactBody: 'Bernard Ennis, co-founder and CEO',
		pages: 'Pages',
		copyright: '© {year} VYTL Works BV',
	},
	home: {
		headline: 'We absorb shocks so you don’t have to.',
		subtitle: 'VYTL Works BV is a wholly owned subsidiary of MetaMaterial Works BV.',
	},
	pages: {
		technology: {
			heading: 'MetaSafe™ metamaterial technology',
			lead: 'A metamaterial that combines high stiffness with a high capacity to dissipate energy.',
		},
		product: {
			heading: 'MetaSafe™ for battery enclosures',
			lead: 'Dissipative metamaterials for light, high-safety structural parts in the battery enclosures of electric vehicles.',
		},
		about: {
			heading: 'About VYTL Works',
			lead: 'Why we founded VYTL Works BV, what we are building, and what guides us.',
		},
		team: {
			heading: 'Meet our team',
			lead: 'Our team brings together expertise in materials science, engineering and innovation to deliver protection solutions.',
		},
		blog: {
			heading: 'News from VYTL Works',
			lead: 'The latest developments, achievements and milestones from VYTL Works BV.',
		},
	},
	team: {
		portraitAlt: 'Portrait of {name}',
		members: {
			bernard: {
				role: 'Co-founder and CEO',
				bio: 'Leads VYTL Works BV in bringing metamaterials out of the lab and into the real world.',
				background:
					'More than 30 years of industrial experience in the automotive, marine and electrical sectors.',
			},
			corentin: {
				role: 'Co-founder and Chief Scientific Officer',
				bio: 'Leads the scientific research and development of dissipative mechanical metamaterials.',
				background: 'Associate professor at the University of Amsterdam.',
			},
			spyros: {
				role: 'Mechanical engineer',
				bio: 'Turns the science of metamaterials into mechanical systems.',
			},
		},
		links: {
			linkedin: 'LinkedIn',
			linkedinLabel: '{name} on LinkedIn',
			website: 'Website',
			websiteLabel: 'Website of {name}',
			email: 'Email',
			emailLabel: 'Email {name}',
		},
	},
	blog: {
		back: 'All posts',
		empty: 'There are no posts yet.',
	},
	localeRedirect: {
		title: 'Choose a language',
	},
	notFound: {
		title: 'This page does not exist',
		body: 'The link may be old, or the address may have a typo.',
		home: 'Go to the home page',
	},
};

export type MessageSchema = typeof en;