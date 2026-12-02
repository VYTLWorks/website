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
			lead: 'Un métamatériau qui allie une grande rigidité à une forte capacité de dissipation.',
		},
		product: {
			heading: 'MetaSafe™ pour les boîtiers de batterie',
			lead: 'Des métamatériaux dissipatifs pour des pièces structurelles légères et très sûres dans les boîtiers de batteries des véhicules électriques.',
		},
		about: {
			heading: 'À propos de VYTL Works',
			lead: 'Pourquoi nous avons fondé VYTL Works BV, ce que nous construisons et ce qui nous guide.',
		},
		team: {
			heading: 'Notre équipe',
			lead: 'Notre équipe réunit des compétences en science des matériaux, en ingénierie et en innovation pour concevoir des solutions de protection.',
		},
		blog: {
			heading: 'Actualités de VYTL Works',
			lead: 'Les dernières avancées, réussites et étapes clés de VYTL Works BV.',
		},
	},
	team: {
		portraitAlt: 'Portrait de {name}',
		members: {
			bernard: {
				role: 'Cofondateur et CEO',
				bio: 'Dirige VYTL Works BV pour faire passer les métamatériaux du laboratoire au monde réel.',
				background:
					'Plus de 30 ans d’expérience industrielle dans l’automobile, le naval et l’électrotechnique.',
			},
			corentin: {
				role: 'Cofondateur et directeur scientifique',
				bio: 'Dirige la recherche et le développement des métamatériaux mécaniques dissipatifs.',
				background: 'Professeur associé à l’Université d’Amsterdam.',
			},
			spyros: {
				role: 'Ingénieur mécanicien',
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