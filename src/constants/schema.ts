import { certifications, education } from '@/data/experience';
import { SITE } from './site';

const BASE = SITE.url.replace(/\/$/, '');

export const PERSON_ID = `${BASE}/#person`;
export const WEBSITE_ID = `${BASE}/#website`;

const experienceCompany = {
	'@type': 'Organization',
	name: 'The Experience Company',
	url: 'https://experience.heygaia.io',
	logo: `${BASE}/images/site/experience-company-logo.svg`,
};

export const personSchema = {
	'@type': 'Person',
	'@id': PERSON_ID,
	name: SITE.name,
	givenName: 'Aryan',
	familyName: 'Randeriya',
	url: `${BASE}/`,
	image: `${BASE}/images/site/aryan-portrait.webp`,
	description:
		'Aryan Randeriya is a developer, designer, and builder based in Ahmedabad, India. He is the founder and CEO of The Experience Company, where he builds GAIA, an open-source personal AI assistant that proactively manages email, calendar, tasks, and workflows.',
	jobTitle: 'Founder & CEO',
	worksFor: experienceCompany,
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Ahmedabad',
		addressRegion: 'Gujarat',
		addressCountry: 'IN',
	},
	email: `mailto:${SITE.email}`,
	alumniOf: education.map((school) => ({
		'@type': 'CollegeOrUniversity',
		name: school.institution,
	})),
	hasCredential: certifications.map((credential) => ({
		'@type': 'EducationalOccupationalCredential',
		name: credential.name,
		credentialCategory: 'certificate',
		url: credential.url,
		recognizedBy: {
			'@type': 'CollegeOrUniversity',
			name: 'Harvard University',
			url: 'https://cs50.harvard.edu/x/',
		},
	})),
	knowsAbout: [
		'Artificial intelligence',
		'AI agents',
		'Product engineering',
		'Human-computer interaction',
		'Robotics',
		'Interaction design',
		'Full-stack web development',
		'React Native',
		'TypeScript',
		'Python',
	],
	sameAs: [
		`https://www.linkedin.com/in/${SITE.linkedin}`,
		`https://github.com/${SITE.github}`,
		`https://x.com/${SITE.twitter}`,
		`https://www.instagram.com/${SITE.instagram}`,
	],
};

export const websiteSchema = {
	'@type': 'WebSite',
	'@id': WEBSITE_ID,
	url: `${BASE}/`,
	name: SITE.name,
	description: SITE.description,
	inLanguage: 'en-US',
	publisher: { '@id': PERSON_ID },
};

export function profilePageSchema({
	url,
	name,
	description,
}: {
	url: string;
	name: string;
	description: string;
}) {
	return {
		'@type': 'ProfilePage',
		'@id': `${url}#webpage`,
		url,
		name,
		description,
		inLanguage: 'en-US',
		isPartOf: { '@id': WEBSITE_ID },
		mainEntity: { '@id': PERSON_ID },
	};
}
