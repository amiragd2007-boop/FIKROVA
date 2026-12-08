import { useContext } from 'react';
import { AccountContext } from '@/contexts/AccountContext';
import { getTheme } from '@/constants/theme';
import { translations } from '@/constants/translations';
export function useAccount() {
 const context = useContext(AccountContext);
 if (!context) throw new Error('useAccount must be used within AccountProvider');
 return { ...context, theme: getTheme(context.data.mode), t: (text: string) => context.data.language === 'ar' ? translations[text] || text : text, rtl: context.data.language === 'ar' };
}
