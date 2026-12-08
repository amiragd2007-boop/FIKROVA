import { people } from './catalog';
import { fundingAmount } from './startups';
export function investorRecommendations(industry: string, stage: string, funding: string) {
 const amount = fundingAmount(funding);
 return people.filter(p => p.role === 'Investor').map(p => {
  const limits = p.id === 'maya' ? [100000, 500000] : p.id === 'omar' ? [50000, 250000] : [250000, 1000000];
  const sufficient = Boolean(industry && stage && amount !== null && amount > 0);
  const score = sufficient ? (p.industry === industry ? 40 : 0) + (p.stage === stage ? 30 : 0) + (amount !== null && amount >= limits[0] && amount <= limits[1] ? 30 : 0) : null;
  return { ...p, score, scoreAvailable: sufficient };
 }).sort((a, b) => (b.score || 0) - (a.score || 0));
}
export const readinessIndicators = [
 { title: 'Business model', description: 'Are your pricing, revenue, and unit economics supported by evidence?', recommendation: 'Test willingness to pay and model acquisition cost and gross margin.' },
 { title: 'Market opportunity', description: 'Have you quantified a reachable market and validated customer need?', recommendation: 'Interview customers and build a bottom-up market estimate.' },
 { title: 'Product development stage', description: 'Do you have a tested product, pilot, or working solution?', recommendation: 'Run a product pilot with one measurable success criterion.' },
 { title: 'Financial planning', description: 'Do you understand runway, burn rate, and use of funds?', recommendation: 'Create an 18-month budget and test conservative assumptions.' },
 { title: 'Team capabilities', description: 'Does your team cover critical skills with clear ownership?', recommendation: 'Identify capability gaps and assign milestones to accountable owners.' },
 { title: 'Competitive advantage', description: 'Can customers explain why your solution beats alternatives?', recommendation: 'Compare alternatives and test your differentiation with customers.' },
 { title: 'Pitch presentation quality', description: 'Does your pitch connect problem, evidence, and a clear funding ask?', recommendation: 'Rehearse a five-minute story and link every major claim to evidence.' },
];
export function assessmentScore(answers: (number | null)[]) {
 const values = readinessIndicators.map((_, index) => Math.max(0, Math.min(4, answers[index] ?? 0)));
 return Math.round(values.reduce((sum, value) => sum + value, 0) / (readinessIndicators.length * 4) * 100);
}
