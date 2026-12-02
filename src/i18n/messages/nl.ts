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
			lead: 'Onze technologie betekent een paradigmaverschuiving in beschermende materialen, met ongekende combinaties van eigenschappen die voorheen onmogelijk te bereiken waren.',
		},
		product: {
			heading: 'MetaSafe™-technologie',
			lead: 'De MetaSafe™-technologie is vanaf de basis ontworpen voor praktische toepassingen in de auto-industrie, met de nadruk op schaalbaarheid, kosteneffectiviteit en aansluiting op de bestaande productie-infrastructuur.',
		},
		about: {
			heading: 'Over VYTL Works',
			lead: 'Ons doel is ontworpen veiligheid toegankelijk, betrouwbaar en klaar voor de praktijk te maken.',
		},
		team: {
			heading: 'Ons team',
			lead: 'Ons toegewijde team brengt expertise samen in materiaalkunde, engineering en innovatie om de modernste beschermingsoplossingen te leveren.',
		},
		blog: {
			heading: 'Laatste nieuws',
			lead: 'Blijf op de hoogte van de nieuwste ontwikkelingen, prestaties en mijlpalen van VYTL Works BV, terwijl we beschermingstechnologie radicaal vernieuwen.',
		},
	},
	team: {
		portraitAlt: 'Portret van {name}',
		members: {
			bernard: {
				role: 'Medeoprichter & CEO',
				bio: 'Leidt de visie van VYTL Works BV om metamaterialen uit het lab naar de echte wereld te brengen.',
				background:
					'Meer dan 30 jaar industriële ervaring in de automotive, maritieme en elektrotechnische sector',
			},
			corentin: {
				role: 'Medeoprichter & CSO',
				bio: 'Leidt het wetenschappelijk onderzoek en de ontwikkeling van dissipatieve mechanische metamaterialen.',
				background: 'Universitair hoofddocent, Universiteit van Amsterdam',
			},
			spyros: {
				role: 'Werktuigbouwkundig ingenieur',
				bio: 'Zet de wetenschap van metamaterialen om in mechanische systemen.',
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