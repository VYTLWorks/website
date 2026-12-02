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
		headline: 'Nous absorbons les chocs pour que vous n’ayez pas à le faire.',
		subtitle: 'VYTL Works BV est une filiale à 100 % de MetaMaterial Works BV.',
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