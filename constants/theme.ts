export const brand = { indigo: '#32327B', violet: '#7C5393', gold: '#FBC348' };
export const alpha = (color: string, opacity: number) => `${color}${Math.round(opacity * 255).toString(16).padStart(2, '0')}`;
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 };
export const radii = { sm: 12, md: 20, lg: 28, pill: 100 };
export const type = { small: 13, body: 16, subtitle: 20, title: 28, hero: 42 };
export const getTheme = (mode: 'dark' | 'light') => ({
  ...brand, background: mode === 'dark' ? brand.indigo : brand.gold,
  surface: mode === 'dark' ? alpha(brand.violet, .28) : alpha(brand.violet, .12),
  elevated: mode === 'dark' ? alpha(brand.violet, .48) : alpha(brand.indigo, .1),
  text: mode === 'dark' ? brand.gold : brand.indigo,
  subtle: mode === 'dark' ? alpha(brand.gold, .74) : alpha(brand.indigo, .75),
  border: mode === 'dark' ? alpha(brand.gold, .16) : alpha(brand.indigo, .2),
  accent: mode === 'dark' ? brand.gold : brand.indigo,
  onAccent: mode === 'dark' ? brand.indigo : brand.gold,
});
export type Theme = ReturnType<typeof getTheme>;
