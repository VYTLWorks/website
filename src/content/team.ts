export interface TeamPhoto {
	src: string;
	width: number;
	height: number;
}

export enum TeamLinkKind {
	LINKEDIN = 'linkedin',
	WEBSITE = 'website',
	EMAIL = 'email',
}

export interface TeamLink {
	kind: TeamLinkKind;
	href: string;
}

/** The message key of each person's role, bio and background is `team.members.<id>`. */
export interface TeamMember {
	id: 'bernard' | 'corentin' | 'spyros';
	name: string;
	photo: TeamPhoto;
	/** Whether `team.members.<id>.background` exists. */
	hasBackground: boolean;
	links: readonly TeamLink[];
}

export const TEAM: readonly TeamMember[] = [
	{
		id: 'bernard',
		name: 'Bernard Ennis',
		photo: { src: '/assets/team/bernard-ennis.jpg', width: 960, height: 960 },
		hasBackground: true,
		links: [
			{ kind: TeamLinkKind.LINKEDIN, href: 'https://www.linkedin.com/in/ennisbl/' },
			{ kind: TeamLinkKind.EMAIL, href: 'mailto:bernard@vytl.works' },
		],
	},
	{
		id: 'corentin',
		name: 'Corentin Coulais',
		photo: { src: '/assets/team/corentin-coulais.jpg', width: 960, height: 960 },
		hasBackground: true,
		links: [
			{
				kind: TeamLinkKind.LINKEDIN,
				href: 'https://www.linkedin.com/in/corentin-coulais-187b02254/',
			},
			{ kind: TeamLinkKind.WEBSITE, href: 'https://coulaislab.com/' },
			{ kind: TeamLinkKind.EMAIL, href: 'mailto:coulais@uva.nl' },
		],
	},
	{
		id: 'spyros',
		name: 'Spyros Fyllaridis',
		photo: { src: '/assets/team/spyros-fyllaridis.jpg', width: 800, height: 800 },
		hasBackground: false,
		links: [
			{ kind: TeamLinkKind.LINKEDIN, href: 'https://www.linkedin.com/in/spyridon-fyllaridis/' },
			{ kind: TeamLinkKind.EMAIL, href: 'mailto:s.fyllaridis@uva.nl' },
		],
	},
];