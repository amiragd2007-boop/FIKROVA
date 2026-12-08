import { getTheme, brand } from '@/constants/theme';
import { migrateAccount } from './storage';
import { assessmentScore, investorRecommendations } from './evaluation';
import { fundingAmount, publicStartups, sampleStartups } from './startups';
import { getInsights } from './activity';
export type QualityCheck = { name: string; passed: boolean };
// Pure, cross-platform smoke checks. Call in a test harness or diagnostic session.
// These verify data contracts only; device UI and native permission tests remain separate.
export function runPrototypeChecks(): QualityCheck[] {
 const dark = getTheme('dark'); const light = getTheme('light');
 const account = migrateAccount({ registered: true, role: 'Visitor', mode: 'light', saved: ['existing'], name: 'Existing account' });
 const stats = getInsights(account, 7);
 const uncertain = investorRecommendations('', '', '');
 const privateProbe = { ...sampleStartups[0], pitchDeck: 'confidential', attachment: 'private-file' };
 const publicProjection = publicStartups({ ...account, startups: [privateProbe] });
 return [
  { name: 'Dark mode contract', passed: dark.background === brand.indigo && dark.text === brand.violet && dark.accent === brand.gold },
  { name: 'Light mode contract', passed: light.background === brand.violet && light.text === brand.indigo && light.accent === brand.gold },
  { name: 'Phase 1 account migration preserves data', passed: account.saved.includes('existing') && account.mode === 'light' && account.role === 'Visitor' && account.name === 'Existing account' },
  { name: 'Assessment minimum score', passed: assessmentScore(Array(7).fill(0)) === 0 },
  { name: 'Assessment maximum score', passed: assessmentScore(Array(7).fill(4)) === 100 },
  { name: 'Assessment weighted calculation', passed: assessmentScore([4, 3, 2, 1, 0, 4, 2]) === 57 },
  { name: 'Funding parser', passed: fundingAmount('250k') === 250000 && fundingAmount('$250,000') === 250000 && fundingAmount('invalid') === null },
  { name: 'No invented analytics', passed: stats.views === 0 && stats.likes === 0 && stats.interest === 0 && stats.chart.every(value => value === 0) },
  { name: 'Incomplete matching preferences have no score', passed: uncertain.every(p => p.score === null) },
  { name: 'Public startup projection excludes private messages and decks', passed: publicProjection.every(s => !('messages' in s) && !('pitchDeck' in s) && !('attachment' in s)) },
 ];
}
