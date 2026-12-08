export const brand = { indigo: '#32327B', violet: '#7C5393', gold: '#FBC348' };
export const alpha = (color: string, opacity: number) => `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };
export const radii = { sm: 12, md: 20, lg: 28, pill: 100 };
export const type = { small: 13, body: 16, subtitle: 20, title: 28, hero: 42 };
// Global Phase 1 + Phase 2 appearance contract. Illustrations retain the brand palette.
// Indigo/violet body text has limited contrast by brand requirement; never fade essential text.
export const getTheme = (mode: 'dark' | 'light') => {
 const text = mode === 'dark' ? brand.violet : brand.indigo;
 return {
  ...brand, background: mode === 'dark' ? brand.indigo : brand.violet,
  surface: alpha(text, .08), elevated: alpha(text, .14),
  text, subtle: text, border: alpha(text, .5),
  accent: brand.gold, onAccent: brand.indigo,
  overlay: alpha(mode === 'dark' ? brand.indigo : brand.violet, .94),
 };
};
export type Theme = ReturnType<typeof getTheme>;
