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
		headline: 'We absorb {shocks} so you don’t have to.',
		headlineShocks: 'shocks',
		lead: 'MetaSafe™ is a new class of dissipative metamaterials: stiff and dissipative at once, through controlled sequential deformation. We are starting with the battery enclosures of electric vehicles.',
		hero: {
			figureLabel:
				'Animation: the wall of the lattice tube unrolls into a flat sheet pierced by square holes turned 45°. Shocks strike the far end of the sheet one after another; each pulse runs across it and folds the holes it passes into red chevrons, which open again behind it.',
		},
		intro: {
			title: 'Stiff and dissipative, in one structure.',
			problem:
				'The structures the automotive industry uses today, such as crash cans or structures based on arches, are either stiff or dissipative, not both. MetaSafe™ is both.',
			mechanism:
				'Each layer of the metamaterial is engineered to buckle exactly when its material starts to yield. It buckles in a controlled sequence and holds a stable, repeatable force plateau, so it needs a much shorter stroke than conventional crash cans.',
			stiffer: '100 times stiffer',
			dissipative: 'Up to 20 times more dissipative',
			comparedTo: 'than the structures that shield batteries today',
			source:
				'Patent WO2025061777A1. Developed with the University of Amsterdam and Tata Steel in NWO TTW project 17883, and published in Nature.',
		},
		chart: {
			title: 'Specific energy absorption against relative density',
			body: 'Each point is a structure from Figure 1c. Higher means more energy absorbed per cubic metre. Our dissipative metamaterials, in red, sit near the top. Nanoprinted metamaterials reach similar performance, but ours can be produced at large scale.',
			summary:
				'Scatter chart of specific energy absorption against relative density. Our two metamaterials sit at the top right, between about 10 to the 6.9 and 10 to the 7.4 joules per cubic metre, above metal foams, honeycombs, tensegrity micro-lattices and the battery box protection.',
			legendOurs: 'Our metamaterials',
			legendOthers: 'Other structures',
			densityAxis: 'Relative density',
			energyAxis: 'Specific energy absorption (J/m³)',
			energyShort: 'Specific energy absorption',
			structure: 'Structure',
			caption:
				'Values are approximate: they are measured from Figure 1c. Snap-through materials have no marker in the figure, so the centre of their area is shown.',
			showTable: 'Show the data as a table',
			hideTable: 'Hide the table',
			tableTitle: 'The data behind the chart',
			series: {
				sequentialLineModes: 'Sequential line modes',
				metacrashcan: 'Metacrashcan',
				ceramicNanolattices: 'Ceramic nanolattices',
				nickelMicrolattices: 'Nickel micro-lattices',
				nanospinodal: 'Nanospinodal',
				tensegrity: 'Tensegrity micro-lattices',
				steelMicrolattices: 'Steel micro-lattices',
				liquidMetal: 'Liquid metal lattices',
				snapThrough: 'Snap-through materials',
				honeycombInPlane: 'Honeycomb, in-plane',
				metalFoams: 'Metal foams',
				batteryBoxProtection: 'Battery box protection',
			},
		},
		benefits: {
			title: 'Made for battery enclosures',
			weight: {
				title: 'Lighter parts',
				body: '30 to 60% less component weight at the same or better crash performance, for more driving range and less CO₂.',
			},
			absorption: {
				title: 'Tunable energy absorption',
				body: 'A compact structure gives strong protection in little space.',
			},
			manufacturing: {
				title: 'Industrial manufacturing',
				body: 'Made by stamping, joining, extrusion or additive manufacturing, in steel, aluminium, polymers or composites.',
			},
			integration: {
				title: 'Cost-neutral integration',
				body: 'Fits into existing battery-box designs without a price premium.',
			},
		},
		video: {
			title: 'Understanding MetaSafe™',
			body: 'The science and technology behind the protection MetaSafe™ offers.',
			download: 'Download the video',
			play: 'Play the video',
		},
	},
	pages: {
		technology: {
			heading: 'MetaSafe™ metamaterial technology',
			lead: 'Our technology represents a paradigm shift in protective materials, offering unprecedented combinations of properties that were previously impossible to achieve.',
		},
		product: {
			heading: 'MetaSafe™ technology',
			lead: 'MetaSafe™ technology is designed from the ground up for real-world automotive applications, with a focus on scalability, cost-effectiveness, and compatibility with existing manufacturing infrastructure.',
		},
		about: {
			heading: 'About VYTL Works',
			lead: 'Our aim is to make engineered safety accessible, reliable and ready for real‑world conditions.',
		},
		team: {
			heading: 'Meet our team',
			lead: 'Our dedicated team brings together expertise in materials science, engineering, and innovation to deliver cutting-edge protection solutions.',
		},
		blog: {
			heading: 'Latest news',
			lead: 'Stay updated with the latest developments, achievements, and milestones from VYTL Works BV as we revolutionize protective technology.',
		},
	},
	team: {
		portraitAlt: 'Portrait of {name}',
		members: {
			bernard: {
				role: 'Co-Founder & CEO',
				bio: 'Leading VYTL Works BV’s vision of bringing metamaterials out of the lab and into the real world.',
				background: '30+ years industrial experience in Automotive, Marine and Electrical sectors',
			},
			corentin: {
				role: 'Co-Founder & CSO',
				bio: 'Leading scientific research and development initiatives in dissipative mechanical metamaterials.',
				background: 'Associate Professor, University of Amsterdam',
			},
			spyros: {
				role: 'Mechanical Engineer',
				bio: 'Turning metamaterials science into mechanical systems.',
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