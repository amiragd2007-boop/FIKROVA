import { useState } from 'react';
import { router } from 'expo-router';
import { useAccount } from './useAccount';
import { validateRegistration } from '@/services/storage';
import { Role } from '@/services/types';
export function useOnboarding() {
 const { data, update } = useAccount();
 const [email, setEmail] = useState(data.email); const [password, setPassword] = useState(''); const [error, setError] = useState('');
 const selectRole = (role: Role) => { update({ role }); router.push('/register'); };
 const destination = () => router.replace(data.role === 'Visitor' ? '/interests' : '/setup');
 const register = () => { const validation = validateRegistration(email, password); if (validation) { setError(validation); return; } update({ email: email.trim().toLowerCase(), registered: true }); destination(); };
 const social = (provider: string) => { update({ registered: true, email: `demo.${provider.toLowerCase()}@fikrova.example` }); destination(); };
 const forgot = () => { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Enter your email first to preview password recovery.'); return; } setError(`Demo recovery for ${email}: no email is sent in Phase 1. Use any password of at least 6 characters to continue.`); };
 return { data, email, password, error, setEmail, setPassword, register, social, forgot, selectRole, update };
}
