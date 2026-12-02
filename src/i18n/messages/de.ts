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
		headline: 'Wir fangen Stöße ab, {promise}',
		headlinePromise: 'damit Sie es nicht müssen.',
		subtitle:
			'VYTL Works BV ist eine hundertprozentige Tochtergesellschaft der MetaMaterial Works BV.',
		description:
			'Unsere Technologie führt eine neue Klasse dissipativer Metamaterialien ein, entwickelt für leichte, hochsichere Strukturbauteile in Batteriegehäusen von Elektrofahrzeugen (BEV).',
		hero: {
			figureLabel:
				'Animation: Die Wand des Gitterrohrs rollt sich zu einer flachen Lage mit um 45° gedrehten quadratischen Löchern ab. Stöße treffen nacheinander das ferne Ende der Lage; jeder Impuls läuft über sie hinweg, faltet die Löcher auf seinem Weg zu roten Winkeln, und hinter ihm öffnen sie sich wieder.',
		},
		intro: {
			title: 'Traditionelle Zielkonflikte überwinden',
			problem:
				'Strukturen, die traditionell in der Automobilindustrie eingesetzt werden, etwa Crashboxen oder bogenbasierte Strukturen, sind entweder steif oder dissipativ, aber nicht beides. Unsere Technologie, MetaSafe™, verbindet hohe Steifigkeit mit hoher Dissipationsfähigkeit.',
			mechanism:
				'Die patentierte Metamaterial-Architektur mit Fließknicken nutzt ein kontrolliertes Zusammenspiel von geometrischem Knicken und Plastizität des Werkstoffs und erzeugt bei der Verformung ein stabiles, reproduzierbares Kraftplateau. Jede Lage des Metamaterials ist so ausgelegt, dass sie genau zu Beginn des Fließens knickt.',
			stiffer: '100-mal steifer',
			dissipative: 'Bis zu 20-mal dissipativer',
			comparedTo: 'als aktuelle Lösungen zur Abschirmung von Batterien',
			source:
				'Patent WO2025061777A1, entwickelt im NWO-TTW-Projekt 17883 in Zusammenarbeit mit der Universität Amsterdam und Tata Steel und kürzlich in Nature vorgestellt.',
		},
		chart: {
			title: 'Spezifische Energieabsorption über der relativen Dichte',
			body: 'Unsere dissipativen Metamaterialien weisen ein außergewöhnlich hohes Verhältnis von Dissipation zu Gewicht auf, das alle traditionellen Strukturen um Größenordnungen übertrifft. Anders als nanogedruckte Metamaterialien mit ähnlicher Leistung lassen sich unsere Metamaterialien in großem Maßstab herstellen und eignen sich damit für die Automobilindustrie.',
			summary:
				'Streudiagramm der spezifischen Energieabsorption über der relativen Dichte. Unsere beiden Metamaterialien liegen oben rechts, zwischen etwa 10 hoch 6,9 und 10 hoch 7,4 Joule pro Kubikmeter, über Metallschäumen, Waben, Tensegrity-Mikrogittern und dem Batteriegehäuseschutz.',
			legendOurs: 'Unsere Metamaterialien',
			legendOthers: 'Andere Strukturen',
			densityAxis: 'Relative Dichte',
			energyAxis: 'Spezifische Energieabsorption (J/m³)',
			energyShort: 'Spezifische Energieabsorption',
			structure: 'Struktur',
			caption:
				'Die Werte sind Näherungen: Sie sind aus Abbildung 1c gemessen. Durchschlagmaterialien haben in der Abbildung keine Markierung, daher ist die Mitte ihres Bereichs gezeigt.',
			showTable: 'Daten als Tabelle anzeigen',
			hideTable: 'Tabelle ausblenden',
			tableTitle: 'Die Daten hinter dem Diagramm',
			series: {
				sequentialLineModes: 'Sequenzielle Linienmoden',
				metacrashcan: 'Metacrashcan',
				ceramicNanolattices: 'Keramische Nanogitter',
				nickelMicrolattices: 'Nickel-Mikrogitter',
				nanospinodal: 'Nanospinodal',
				tensegrity: 'Tensegrity-Mikrogitter',
				steelMicrolattices: 'Stahl-Mikrogitter',
				liquidMetal: 'Flüssigmetallgitter',
				snapThrough: 'Durchschlagmaterialien',
				honeycombInPlane: 'Waben, in der Ebene',
				metalFoams: 'Metallschäume',
				batteryBoxProtection: 'Batteriegehäuseschutz',
			},
		},
		benefits: {
			title: 'Hauptmerkmale',
			weight: {
				title: 'Deutliche Gewichtsreduzierung',
				body: 'Ohne Einbußen bei der Crashperformance, für mehr Reichweite und einen geringeren CO₂-Fußabdruck.',
			},
			absorption: {
				title: 'Abstimmbare, hohe Energieabsorption',
				body: 'Die kompakte Bauform bietet überlegenen Schutz auf kleinstem Raum.',
			},
			manufacturing: {
				title: 'Fertigungskompatibilität',
				body: 'Funktioniert mit industriellen Fertigungsverfahren: Stanzen, Fügen, Strangpressen und additive Fertigung.',
			},
			integration: {
				title: 'Kostenneutrale Integration',
				body: 'Lässt sich nahtlos und ohne Mehrkosten in bestehende Batteriegehäuse-Designs integrieren.',
			},
		},
		video: {
			title: 'MetaSafe™ verstehen',
			body: 'Die Wissenschaft und Technologie hinter den fortschrittlichen Schutzlösungen von MetaSafe™.',
			download: 'Video herunterladen',
			play: 'Video abspielen',
		},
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