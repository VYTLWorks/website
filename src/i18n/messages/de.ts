import type { MessageSchema } from '#/i18n/messages/en.ts';

export const de: MessageSchema = {
	common: {
		siteName: 'VYTL Works',
		skipToContent: 'Zum Inhalt springen',
	},
	nav: {
		label: 'Hauptnavigation',
		home: 'VYTL Works Startseite',
		openMenu: 'Menü öffnen',
		closeMenu: 'Menü schließen',
		language: 'Sprache',
		darkTheme: 'Dunkles Design',
		technology: 'Technologie',
		product: 'Produkt',
		team: 'Team',
		about: 'Über uns',
		blog: 'Blog',
	},
	footer: {
		subsidiary:
			'Die VYTL Works BV ist eine hundertprozentige Tochtergesellschaft der MetaMaterial Works BV.',
		contact: 'Kontakt',
		contactBody: 'Bernard Ennis, Mitgründer und CEO',
		pages: 'Seiten',
		copyright: '© {year} VYTL Works BV',
	},
	home: {
		headline: 'Wir absorbieren Stöße, damit Sie es nicht müssen.',
		subtitle:
			'Die VYTL Works BV ist eine hundertprozentige Tochtergesellschaft der MetaMaterial Works BV.',
	},
	pages: {
		technology: {
			heading: 'Die Metamaterial-Technologie MetaSafe™',
			lead: 'Ein Metamaterial, das hohe Steifigkeit mit hoher Dissipationsfähigkeit verbindet.',
		},
		product: {
			heading: 'MetaSafe™ für Batteriegehäuse',
			lead: 'Dissipative Metamaterialien für leichte Strukturbauteile mit hohem Sicherheitsniveau in den Batteriegehäusen von Elektrofahrzeugen.',
		},
		about: {
			heading: 'Über VYTL Works',
			lead: 'Warum wir die VYTL Works BV gegründet haben, was wir entwickeln und was uns leitet.',
		},
		team: {
			heading: 'Unser Team',
			lead: 'Unser Team vereint Fachwissen aus Materialwissenschaft, Ingenieurwesen und Innovation, um Schutzlösungen zu entwickeln.',
		},
		blog: {
			heading: 'Neues von VYTL Works',
			lead: 'Die neuesten Entwicklungen, Erfolge und Meilensteine der VYTL Works BV.',
		},
	},
	team: {
		portraitAlt: 'Porträt von {name}',
		members: {
			bernard: {
				role: 'Mitgründer und CEO',
				bio: 'Führt die VYTL Works BV auf dem Weg, Metamaterialien aus dem Labor in die Praxis zu bringen.',
				background:
					'Mehr als 30 Jahre Industrieerfahrung in der Automobil-, Schiffbau- und Elektrobranche.',
			},
			corentin: {
				role: 'Mitgründer und Chief Scientific Officer',
				bio: 'Leitet die Forschung und Entwicklung dissipativer mechanischer Metamaterialien.',
				background: 'Associate Professor an der Universität Amsterdam.',
			},
			spyros: {
				role: 'Maschinenbauingenieur',
				bio: 'Macht aus der Wissenschaft der Metamaterialien mechanische Systeme.',
			},
		},
		links: {
			linkedin: 'LinkedIn',
			linkedinLabel: '{name} auf LinkedIn',
			website: 'Website',
			websiteLabel: 'Website von {name}',
			email: 'E-Mail',
			emailLabel: 'E-Mail an {name}',
		},
	},
	blog: {
		back: 'Alle Beiträge',
		empty: 'Es gibt noch keine Beiträge.',
	},
	localeRedirect: {
		title: 'Sprache wählen',
	},
	notFound: {
		title: 'Diese Seite gibt es nicht',
		body: 'Der Link ist vielleicht veraltet, oder die Adresse enthält einen Tippfehler.',
		home: 'Zur Startseite',
	},
};