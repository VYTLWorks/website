import type { MessageSchema } from '#/i18n/messages/en.ts';

export const fr: MessageSchema = {
	common: {
		siteName: 'VYTL Works',
		skipToContent: 'Aller au contenu',
	},
	nav: {
		label: 'Navigation principale',
		home: 'Accueil VYTL Works',
		openMenu: 'Ouvrir le menu',
		closeMenu: 'Fermer le menu',
		language: 'Langue',
		darkTheme: 'Thème sombre',
		technology: 'Technologie',
		product: 'Produit',
		team: 'Équipe',
		about: 'À propos',
		blog: 'Blog',
	},
	footer: {
		subsidiary: 'VYTL Works BV est une filiale à 100 % de MetaMaterial Works BV.',
		contact: 'Contact',
		contactBody: 'Bernard Ennis, cofondateur et CEO',
		pages: 'Pages',
		copyright: '© {year} VYTL Works BV',
	},
	home: {
		headline: 'Nous absorbons les chocs {promise}',
		headlinePromise: 'pour que vous n’ayez pas à le faire.',
		subtitle: 'VYTL Works BV est une filiale à 100 % de MetaMaterial Works BV.',
		description:
			'Notre technologie introduit une nouvelle classe de métamatériaux dissipatifs conçus pour des composants structurels légers et très sûrs dans les boîtiers de batteries des véhicules électriques (BEV).',
		hero: {
			figureLabel:
				'Animation : la paroi du tube en treillis se déroule en une nappe plane percée de trous carrés tournés de 45°. Des chocs frappent l’extrémité lointaine de la nappe l’un après l’autre ; chaque impulsion la traverse, replie en chevrons rouges les trous qu’elle croise, et ils se rouvrent derrière elle.',
		},
		intro: {
			title: 'Dépasser les compromis traditionnels',
			problem:
				'Les structures traditionnellement utilisées dans l’industrie automobile, par exemple les absorbeurs de chocs ou les structures en arches, sont soit rigides, soit dissipatives, mais pas les deux. Notre technologie, MetaSafe™, associe une grande rigidité à une grande capacité de dissipation.',
			mechanism:
				'L’architecture brevetée de métamatériau mécanique à flambement plastique exploite une interaction contrôlée entre le flambement géométrique et la plasticité du matériau, et produit un plateau de force stable et reproductible pendant la déformation. Chaque couche du métamatériau est conçue pour flamber précisément au début de la plastification.',
			stiffer: '100 fois plus rigide',
			dissipative: 'Jusqu’à 20 fois plus dissipatif',
			comparedTo: 'que les solutions actuelles de protection des batteries',
			source:
				'Brevet WO2025061777A1, développé dans le cadre du projet NWO TTW 17883 en collaboration avec l’Université d’Amsterdam et Tata Steel, et récemment présenté dans Nature.',
		},
		chart: {
			title: 'Absorption d’énergie spécifique en fonction de la densité relative',
			body: 'Nos métamatériaux dissipatifs présentent un rapport entre dissipation et poids exceptionnellement élevé, qui surpasse toutes les structures traditionnelles de plusieurs ordres de grandeur. Contrairement aux métamatériaux nano-imprimés aux performances similaires, les nôtres peuvent être produits à grande échelle, ce qui les rend viables pour le secteur automobile.',
			summary:
				'Nuage de points de l’absorption d’énergie spécifique en fonction de la densité relative. Nos deux métamatériaux se situent en haut à droite, entre environ 10 puissance 6,9 et 10 puissance 7,4 joules par mètre cube, au-dessus des mousses métalliques, des nids d’abeilles, des microtreillis de tenségrité et de la protection de boîtier de batterie.',
			legendOurs: 'Nos métamatériaux',
			legendOthers: 'Autres structures',
			densityAxis: 'Densité relative',
			energyAxis: 'Absorption d’énergie spécifique (J/m³)',
			energyShort: 'Absorption d’énergie spécifique',
			structure: 'Structure',
			caption:
				'Les valeurs sont approximatives : elles sont mesurées sur la figure 1c. Les matériaux à claquage n’ont pas de marqueur sur la figure : le centre de leur zone est indiqué.',
			showTable: 'Afficher les données sous forme de tableau',
			hideTable: 'Masquer le tableau',
			tableTitle: 'Les données du graphique',
			series: {
				sequentialLineModes: 'Modes linéaires séquentiels',
				metacrashcan: 'Metacrashcan',
				ceramicNanolattices: 'Nanotreillis céramiques',
				nickelMicrolattices: 'Microtreillis en nickel',
				nanospinodal: 'Nanospinodal',
				tensegrity: 'Microtreillis de tenségrité',
				steelMicrolattices: 'Microtreillis en acier',
				liquidMetal: 'Treillis en métal liquide',
				snapThrough: 'Matériaux à claquage',
				honeycombInPlane: 'Nid d’abeilles, dans le plan',
				metalFoams: 'Mousses métalliques',
				batteryBoxProtection: 'Protection de boîtier de batterie',
			},
		},
		benefits: {
			title: 'Caractéristiques clés',
			weight: {
				title: 'Réduction de poids significative',
				body: 'Sans compromis sur les performances en crash, pour une autonomie accrue et une empreinte CO₂ réduite.',
			},
			absorption: {
				title: 'Absorption d’énergie élevée et ajustable',
				body: 'Un format compact offre une protection supérieure dans un espace minimal.',
			},
			manufacturing: {
				title: 'Compatibilité industrielle',
				body: 'Compatible avec les procédés de fabrication industriels : emboutissage, assemblage, extrusion et fabrication additive.',
			},
			integration: {
				title: 'Intégration sans surcoût',
				body: 'S’intègre parfaitement aux boîtiers de batteries existants, sans surcoût.',
			},
		},
		video: {
			title: 'Comprendre MetaSafe™',
			body: 'La science et la technologie derrière les solutions de protection avancées de MetaSafe™.',
			download: 'Télécharger la vidéo',
			play: 'Lire la vidéo',
		},
	},
	pages: {
		technology: {
			heading: 'La technologie de métamatériaux MetaSafe™',
			lead: 'Notre technologie représente un changement de paradigme dans les matériaux de protection, en offrant des combinaisons de propriétés sans précédent, auparavant impossibles à atteindre.',
		},
		product: {
			heading: 'La technologie MetaSafe™',
			lead: 'La technologie MetaSafe™ est conçue dès l’origine pour des applications automobiles réelles, avec l’accent sur l’industrialisation à grande échelle, la maîtrise des coûts et la compatibilité avec les infrastructures de production existantes.',
		},
		about: {
			heading: 'À propos de VYTL Works',
			lead: 'Notre objectif est de rendre la sécurité conçue par l’ingénierie accessible, fiable et prête pour les conditions réelles.',
		},
		team: {
			heading: 'Notre équipe',
			lead: 'Notre équipe engagée réunit des compétences en science des matériaux, en ingénierie et en innovation pour proposer des solutions de protection de pointe.',
		},
		blog: {
			heading: 'Dernières actualités',
			lead: 'Suivez les derniers développements, réussites et étapes clés de VYTL Works BV, alors que nous révolutionnons la technologie de protection.',
		},
	},
	team: {
		portraitAlt: 'Portrait de {name}',
		members: {
			bernard: {
				role: 'Cofondateur & CEO',
				bio: 'Porte la vision de VYTL Works BV : sortir les métamatériaux du laboratoire pour les amener dans le monde réel.',
				background:
					'Plus de 30 ans d’expérience industrielle dans les secteurs de l’automobile, de la marine et de l’électrotechnique',
			},
			corentin: {
				role: 'Cofondateur & CSO',
				bio: 'Dirige les travaux de recherche et de développement sur les métamatériaux mécaniques dissipatifs.',
				background: 'Professeur associé, Université d’Amsterdam',
			},
			spyros: {
				role: 'Ingénieur mécanique',
				bio: 'Transforme la science des métamatériaux en systèmes mécaniques.',
			},
		},
		links: {
			linkedin: 'LinkedIn',
			linkedinLabel: '{name} sur LinkedIn',
			website: 'Site web',
			websiteLabel: 'Site web de {name}',
			email: 'E-mail',
			emailLabel: 'Écrire à {name}',
		},
	},
	blog: {
		back: 'Tous les articles',
		empty: 'Il n’y a pas encore d’article.',
	},
	localeRedirect: {
		title: 'Choisir une langue',
	},
	notFound: {
		title: 'Cette page n’existe pas',
		body: 'Le lien est peut-être ancien, ou l’adresse contient une faute de frappe.',
		home: 'Aller à la page d’accueil',
	},
};