import type { MessageSchema } from '#/i18n/messages/en.ts';

export const nl: MessageSchema = {
	common: {
		siteName: 'VYTL Works',
		skipToContent: 'Naar de inhoud',
	},
	nav: {
		label: 'Hoofdnavigatie',
		home: 'VYTL Works startpagina',
		openMenu: 'Menu openen',
		closeMenu: 'Menu sluiten',
		language: 'Taal',
		darkTheme: 'Donker thema',
		technology: 'Technologie',
		product: 'Product',
		team: 'Team',
		about: 'Over ons',
		blog: 'Blog',
	},
	footer: {
		subsidiary: 'VYTL Works BV is een volledige dochteronderneming van MetaMaterial Works BV.',
		contact: 'Contact',
		contactBody: 'Bernard Ennis, medeoprichter en CEO',
		pages: 'Pagina’s',
		copyright: '© {year} VYTL Works BV',
	},
	home: {
		headline: 'Wij vangen schokken op, zodat u dat niet hoeft te doen.',
		subtitle: 'VYTL Works BV is een volledige dochteronderneming van MetaMaterial Works BV.',
	},
	pages: {
		technology: {
			heading: 'De metamateriaaltechnologie MetaSafe™',
			lead: 'Een metamateriaal dat hoge stijfheid combineert met een hoog dissipatievermogen.',
		},
		product: {
			heading: 'MetaSafe™ voor batterijbehuizingen',
			lead: 'Dissipatieve metamaterialen voor lichte constructiedelen met een hoog veiligheidsniveau in de batterijbehuizingen van elektrische voertuigen.',
		},
		about: {
			heading: 'Over VYTL Works',
			lead: 'Waarom we VYTL Works BV hebben opgericht, wat we bouwen en wat ons drijft.',
		},
		team: {
			heading: 'Ons team',
			lead: 'Ons team brengt expertise in materiaalkunde, techniek en innovatie samen om beschermingsoplossingen te leveren.',
		},
		blog: {
			heading: 'Nieuws van VYTL Works',
			lead: 'De nieuwste ontwikkelingen, prestaties en mijlpalen van VYTL Works BV.',
		},
	},
	team: {
		portraitAlt: 'Portret van {name}',
		members: {
			bernard: {
				role: 'Medeoprichter en CEO',
				bio: 'Leidt VYTL Works BV bij het brengen van metamaterialen van het lab naar de echte wereld.',
				background:
					'Meer dan 30 jaar industriële ervaring in de automotive, de maritieme sector en de elektrotechniek.',
			},
			corentin: {
				role: 'Medeoprichter en Chief Scientific Officer',
				bio: 'Leidt het wetenschappelijk onderzoek naar en de ontwikkeling van dissipatieve mechanische metamaterialen.',
				background: 'Universitair hoofddocent aan de Universiteit van Amsterdam.',
			},
			spyros: {
				role: 'Werktuigbouwkundig ingenieur',
				bio: 'Vertaalt de wetenschap van metamaterialen naar mechanische systemen.',
			},
		},
		links: {
			linkedin: 'LinkedIn',
			linkedinLabel: '{name} op LinkedIn',
			website: 'Website',
			websiteLabel: 'Website van {name}',
			email: 'E-mail',
			emailLabel: 'E-mail {name}',
		},
	},
	blog: {
		back: 'Alle berichten',
		empty: 'Er zijn nog geen berichten.',
	},
	localeRedirect: {
		title: 'Kies een taal',
	},
	notFound: {
		title: 'Deze pagina bestaat niet',
		body: 'De link is misschien verouderd, of het adres bevat een typfout.',
		home: 'Naar de startpagina',
	},
};