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
			lead: 'Unsere Technologie steht für einen Paradigmenwechsel bei Schutzmaterialien: Sie vereint Eigenschaften in bisher unerreichten Kombinationen, die zuvor unmöglich zu verwirklichen waren.',
		},
		product: {
			heading: 'MetaSafe™-Technologie',
			lead: 'Die MetaSafe™-Technologie ist von Grund auf für reale Anwendungen im Automobil entwickelt, mit Fokus auf Skalierbarkeit, Kosteneffizienz und Kompatibilität mit der bestehenden Fertigungsinfrastruktur.',
		},
		about: {
			heading: 'Über VYTL Works',
			lead: 'Unser Ziel ist es, technisch gestaltete Sicherheit zugänglich, zuverlässig und bereit für reale Bedingungen zu machen.',
		},
		team: {
			heading: 'Unser Team',
			lead: 'Unser engagiertes Team bündelt Fachwissen in Werkstoffwissenschaft, Ingenieurwesen und Innovation, um Schutzlösungen auf dem neuesten Stand der Technik zu liefern.',
		},
		blog: {
			heading: 'Aktuelle Neuigkeiten',
			lead: 'Bleiben Sie auf dem Laufenden über die neuesten Entwicklungen, Erfolge und Meilensteine von VYTL Works BV, während wir die Schutztechnologie revolutionieren.',
		},
	},
	team: {
		portraitAlt: 'Porträt von {name}',
		members: {
			bernard: {
				role: 'Mitgründer & CEO',
				bio: 'Leitet die Vision von VYTL Works BV, Metamaterialien aus dem Labor in die reale Welt zu bringen.',
				background:
					'Mehr als 30 Jahre Industrieerfahrung in den Branchen Automobil, Schifffahrt und Elektrotechnik',
			},
			corentin: {
				role: 'Mitgründer & CSO',
				bio: 'Leitet die wissenschaftliche Forschung und Entwicklung zu dissipativen mechanischen Metamaterialien.',
				background: 'Associate Professor, Universität Amsterdam',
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