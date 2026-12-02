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
		headline: 'Wij vangen schokken op {promise}',
		headlinePromise: 'zodat u dat niet hoeft te doen.',
		subtitle: 'VYTL Works BV is een volledige dochteronderneming van MetaMaterial Works BV.',
		description:
			'Onze technologie introduceert een nieuwe klasse dissipatieve metamaterialen, ontworpen voor lichte, zeer veilige constructieve onderdelen in de batterijbehuizingen van elektrische voertuigen (BEV).',
		hero: {
			figureLabel:
				'Animatie: de wand van de roosterbuis rolt zich uit tot een vlakke laag met vierkante gaten die 45° zijn gedraaid. Schokken treffen na elkaar het verre uiteinde van de laag; elke puls trekt eroverheen, vouwt de gaten op zijn weg tot rode punthaken, en achter hem gaan ze weer open.',
		},
		intro: {
			title: 'Traditionele afwegingen doorbreken',
			problem:
				'Constructies die traditioneel in de auto-industrie worden gebruikt, zoals crashboxen of constructies op basis van bogen, zijn óf stijf óf dissipatief, maar niet allebei. Onze technologie, MetaSafe™, combineert een hoge stijfheid met een hoog dissipatief vermogen.',
			mechanism:
				'De gepatenteerde mechanische metamateriaalarchitectuur met vloeiknik benut een gecontroleerde wisselwerking tussen geometrisch knikken en de plasticiteit van het materiaal, en levert tijdens de vervorming een stabiel, herhaalbaar krachtplateau. Elke laag van het metamateriaal is zo ontworpen dat ze precies knikt op het moment dat het materiaal begint te vloeien.',
			stiffer: '100 keer stijver',
			dissipative: 'Tot 20 keer meer dissipatief',
			comparedTo: 'dan de huidige oplossingen voor de afscherming van batterijen',
			source:
				'Octrooi WO2025061777A1, ontwikkeld in NWO-TTW-project 17883 in samenwerking met de Universiteit van Amsterdam en Tata Steel, en onlangs verschenen in Nature.',
		},
		chart: {
			title: 'Specifieke energieabsorptie tegenover relatieve dichtheid',
			body: 'Onze dissipatieve metamaterialen hebben een uitzonderlijk hoge verhouding tussen dissipatie en gewicht, die alle traditionele constructies met ordes van grootte overtreft. Anders dan nanogeprinte metamaterialen met vergelijkbare prestaties kunnen onze metamaterialen op grote schaal worden geproduceerd, waardoor ze geschikt zijn voor de auto-industrie.',
			summary:
				'Spreidingsdiagram van specifieke energieabsorptie tegenover relatieve dichtheid. Onze twee metamaterialen liggen rechtsboven, tussen ongeveer 10 tot de macht 6,9 en 10 tot de macht 7,4 joule per kubieke meter, boven metaalschuimen, honingraten, tensegrity-microroosters en de bescherming van batterijbehuizingen.',
			legendOurs: 'Onze metamaterialen',
			legendOthers: 'Andere structuren',
			densityAxis: 'Relatieve dichtheid',
			energyAxis: 'Specifieke energieabsorptie (J/m³)',
			energyShort: 'Specifieke energieabsorptie',
			structure: 'Structuur',
			caption:
				'De waarden zijn bij benadering: ze zijn gemeten in figuur 1c. Doorslagmaterialen hebben in de figuur geen markering, daarom staat het midden van hun gebied in de grafiek.',
			showTable: 'Toon de gegevens als tabel',
			hideTable: 'Verberg de tabel',
			tableTitle: 'De gegevens achter de grafiek',
			series: {
				sequentialLineModes: 'Sequentiële lijnmodi',
				metacrashcan: 'Metacrashcan',
				ceramicNanolattices: 'Keramische nanoroosters',
				nickelMicrolattices: 'Nikkel-microroosters',
				nanospinodal: 'Nanospinodaal',
				tensegrity: 'Tensegrity-microroosters',
				steelMicrolattices: 'Stalen microroosters',
				liquidMetal: 'Roosters van vloeibaar metaal',
				snapThrough: 'Doorslagmaterialen',
				honeycombInPlane: 'Honingraat, in het vlak',
				metalFoams: 'Metaalschuimen',
				batteryBoxProtection: 'Bescherming van batterijbehuizingen',
			},
		},
		benefits: {
			title: 'Belangrijkste kenmerken',
			weight: {
				title: 'Aanzienlijke gewichtsbesparing',
				body: 'Zonder in te leveren op crashprestaties, voor een grotere actieradius en een kleinere CO₂-voetafdruk.',
			},
			absorption: {
				title: 'Instelbare, hoge energieabsorptie',
				body: 'Een compacte vorm biedt superieure bescherming in minimale ruimte.',
			},
			manufacturing: {
				title: 'Geschikt voor industriële productie',
				body: 'Werkt met industriële productieroutes: stansen, verbinden, extrusie en additieve productie.',
			},
			integration: {
				title: 'Kostenneutrale integratie',
				body: 'Past naadloos in bestaande ontwerpen van batterijbehuizingen, zonder meerkosten.',
			},
		},
		video: {
			title: 'MetaSafe™ begrijpen',
			body: 'De wetenschap en technologie achter de geavanceerde beschermingsoplossingen van MetaSafe™.',
			download: 'Download de video',
			play: 'Video afspelen',
		},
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