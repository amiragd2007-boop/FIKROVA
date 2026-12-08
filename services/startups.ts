import { AppData, Startup } from './types';
export type StartupDraft = Pick<Startup, 'name' | 'summary' | 'industry' | 'stage' | 'teamSize' | 'funding' | 'location' | 'website'>;
export const sampleStartups: Startup[] = [
 { id: 'canvas', name: 'Canvas Collective', summary: 'An independent creative economy connecting makers with tools and meaningful opportunities.', industry: 'Digital Art', stage: 'Seed', teamSize: 5, funding: '$300,000', location: 'Remote', website: '', createdAt: '2026-12-01T12:00:00Z', ownerName: 'Noah Williams', ownerRole: 'Founder', person: 'noah' },
 { id: 'roomly', name: 'Roomly', summary: 'Thoughtful interior design tools that help people create affordable spaces that feel like home.', industry: 'Interior Design', stage: 'Pre-seed', teamSize: 3, funding: '$150,000', location: 'Dubai', website: '', createdAt: '2026-12-02T12:00:00Z', ownerName: 'Lina Hassan', ownerRole: 'Founder', person: 'lina' },
];
// Whitelist public fields so future private data can never leak into discovery or chat summaries.
export function publicStartups(data: AppData): Startup[] {
 return [...data.startups, ...sampleStartups].map(s => ({ id: s.id, name: s.name, summary: s.summary, industry: s.industry, stage: s.stage, teamSize: s.teamSize, funding: s.funding, location: s.location, website: s.website, createdAt: s.createdAt, ownerName: s.ownerName, ownerRole: s.ownerRole, person: s.person }));
}
export function fundingAmount(value: string) {
 const clean = value.trim().toLowerCase().replace(/[$,\s]/g, '');
 const match = clean.match(/^(\d+(?:\.\d+)?)(k|m)?$/);
 return match ? Number(match[1]) * (match[2] === 'm' ? 1000000 : match[2] === 'k' ? 1000 : 1) : null;
}
export function validateStartup(draft: StartupDraft) {
 if (!draft.name.trim()) return 'Add a startup name.';
 if (draft.summary.trim().length < 20 || draft.summary.trim().length > 500) return 'Use a public summary between 20 and 500 characters. Do not include confidential information.';
 if (!Number.isInteger(draft.teamSize) || draft.teamSize < 1 || draft.teamSize > 100000) return 'Team size must be a positive whole number.';
 const amount = fundingAmount(draft.funding);
 if (amount === null || amount <= 0) return 'Enter a positive USD funding amount, such as $250,000 or 250k.';
 if (draft.website && !/^https?:\/\/.+/i.test(draft.website)) return 'Use a complete website URL starting with https://.';
 return '';
}
