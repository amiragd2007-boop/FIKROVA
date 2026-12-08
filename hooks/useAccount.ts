import { useContext } from 'react';
import { AccountContext } from '@/contexts/AccountContext';
import { getTheme } from '@/constants/theme';
import { translations } from '@/constants/translations';
import { phase2Translations } from '@/constants/phase2Translations';
export function useAccount() {
 const context = useContext(AccountContext);
 if (!context) throw new Error('useAccount must be used within AccountProvider');
 return { ...context, theme: getTheme(context.data.mode), t: (text: string) => context.data.language === 'ar' ? translations[text] || phase2Translations[text] || text : text, rtl: context.data.language === 'ar' };
}
