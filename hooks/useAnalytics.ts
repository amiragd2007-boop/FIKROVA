import { useMemo, useState } from 'react';
import { assessmentScore, readinessIndicators } from '@/services/evaluation';
import { getInsights } from '@/services/activity';
import { useAccount } from './useAccount';
export function useAssessment() {
 const { data, mutate } = useAccount(); const [submitted, setSubmitted] = useState(data.assessment.every(a => a !== null));
 const answers = data.assessment; const answered = answers.filter(a => a !== null).length; const score = assessmentScore(answers);
 const choose = (index: number, value: number) => { setSubmitted(false); mutate(old => ({ ...old, assessment: old.assessment.map((a, i) => i === index ? value : a) })); };
 const reset = () => { setSubmitted(false); mutate(old => ({ ...old, assessment: Array(7).fill(null) })); };
 return { answers, answered, score, submitted, submit: () => setSubmitted(true), choose, reset, indicators: readinessIndicators };
}
export function useInsights() {
 const { data } = useAccount(); const [days, setDays] = useState(7);
 const result = useMemo(() => getInsights(data, days), [data.activity, data.startups, data.artworks, data.role, data.liked, data.interested, days]);
 return { result, days, setDays, visitor: data.role === 'Visitor' };
}
