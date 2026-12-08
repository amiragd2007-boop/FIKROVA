import { people } from './catalog';
export function investorRecommendations(industry: string, stage: string, funding: string) {
 const amount = Number(funding.replace(/[^0-9.]/g, '')) || 250000;
 return people.filter(p => p.role === 'Investor').map(p => {
  const limits = p.id === 'maya' ? [100000, 500000] : p.id === 'omar' ? [50000, 250000] : [250000, 1000000];
  const score = 55 + (p.industry === industry ? 20 : 7) + (p.stage === stage ? 15 : 5) + (amount >= limits[0] && amount <= limits[1] ? 10 : 3);
  return { ...p, score };
 }).sort((a, b) => b.score - a.score);
}
export const readinessIndicators = [
 { title: 'Problem validation', description: 'Have customers confirmed a problem worth solving?', recommendation: 'Interview five potential customers and document their current workarounds.' },
 { title: 'Market opportunity', description: 'Can you quantify a reachable, growing market?', recommendation: 'Build a bottom-up market estimate from customer count and annual spend.' },
 { title: 'Traction & evidence', description: 'Do you have pilots, users, revenue, or retention?', recommendation: 'Run a pilot with a clear success metric and collect evidence.' },
 { title: 'Business model', description: 'Are pricing and unit economics supported by evidence?', recommendation: 'Test willingness to pay and estimate acquisition cost and gross margin.' },
 { title: 'Team & execution', description: 'Does the team have the skills and a clear roadmap?', recommendation: 'Define ownership and milestones for the next 18 months.' },
];
