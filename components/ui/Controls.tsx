import { ReactNode, memo } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAccount } from '@/hooks/useAccount';
import { alpha, brand } from '@/constants/theme';
interface ButtonProps { title: string; onPress: () => void; secondary?: boolean; disabled?: boolean; icon?: keyof typeof Feather.glyphMap; compact?: boolean }
export const Button = memo(function Button({ title, onPress, secondary = false, disabled = false, icon, compact = false }: ButtonProps) {
 const { theme, t } = useAccount();
 return <Pressable accessibilityRole="button" accessibilityLabel={t(title)} disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, compact ? styles.compact : null, { backgroundColor: secondary ? theme.surface : theme.accent, borderColor: secondary ? theme.border : theme.accent, opacity: disabled ? .45 : pressed ? .75 : 1, transform: [{ scale: pressed ? .98 : 1 }] }]}>{icon ? <Feather name={icon} size={18} color={secondary ? theme.text : theme.onAccent} /> : null}<Text style={[styles.buttonText, { color: secondary ? theme.text : theme.onAccent }]}>{t(title)}</Text></Pressable>;
});
interface FieldProps extends TextInputProps { label: string; error?: string }
export function Field({ label, error, style, ...props }: FieldProps) {
 const { theme, t, rtl } = useAccount();
 return <View style={styles.field}><Text style={[styles.label, { color: theme.text, textAlign: rtl ? 'right' : 'left' }]}>{t(label)}</Text><TextInput accessibilityLabel={t(label)} placeholderTextColor={theme.subtle} selectionColor={theme.accent} style={[styles.input, { color: theme.text, backgroundColor: theme.surface, borderColor: error ? theme.accent : theme.border, textAlign: rtl ? 'right' : 'left' }, props.multiline ? styles.multiline : null, style]} {...props} />{error ? <View style={styles.error}><Feather name="alert-circle" color={theme.text} size={16}/><Text style={[styles.hint, { color: theme.text }]}>{error}</Text></View> : null}</View>;
}
interface IconButtonProps { name: keyof typeof Feather.glyphMap; onPress: () => void; label: string; selected?: boolean }
export const IconButton = memo(function IconButton({ name, onPress, label, selected = false }: IconButtonProps) {
 const { theme, t } = useAccount();
 return <Pressable accessibilityRole="button" accessibilityLabel={t(label)} onPress={onPress} style={({ pressed }) => [styles.icon, { backgroundColor: selected ? alpha(brand.gold, .22) : theme.surface, borderColor: theme.border, opacity: pressed ? .6 : 1 }]}><Feather name={name} size={21} color={selected ? theme.accent : theme.text}/></Pressable>;
});
interface ChipProps { label: string; selected?: boolean; onPress: () => void }
export const Chip = memo(function Chip({ label, selected = false, onPress }: ChipProps) {
 const { theme, t } = useAccount();
 return <Pressable accessibilityRole="button" accessibilityState={{ selected }} onPress={onPress} style={({ pressed }) => [styles.chip, { backgroundColor: selected ? theme.accent : theme.surface, borderColor: selected ? theme.accent : theme.border, opacity: pressed ? .65 : 1 }]}><Text style={[styles.chipText, { color: selected ? theme.onAccent : theme.subtle }]}>{t(label)}</Text></Pressable>;
});
interface LabelProps { children: ReactNode; subtle?: boolean; large?: boolean }
export function Label({ children, subtle = false, large = false }: LabelProps) { const { theme } = useAccount(); return <Text style={[large ? styles.title : styles.body, { color: subtle ? theme.subtle : theme.text }]}>{children}</Text>; }
const styles = StyleSheet.create({ button: { minHeight: 56, borderRadius: 18, borderWidth: 1, paddingHorizontal: 20, paddingVertical: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 10 }, compact: { minHeight: 48, paddingVertical: 12, paddingHorizontal: 16 }, buttonText: { fontSize: 16, fontWeight: '700', includeFontPadding: false }, field: { gap: 8, width: '100%' }, label: { fontSize: 14, fontWeight: '600' }, input: { borderWidth: 1, borderRadius: 16, minHeight: 56, paddingHorizontal: 16, paddingVertical: 14, fontSize: 16, includeFontPadding: false }, multiline: { minHeight: 120, textAlignVertical: 'top', lineHeight: 26 }, hint: { fontSize: 14, lineHeight: 22, flex: 1 }, error: { flexDirection: 'row', gap: 8, alignItems: 'center' }, icon: { width: 48, height: 48, borderRadius: 16, borderWidth: 1, alignItems: 'center', justifyContent: 'center' }, chip: { height: 44, borderRadius: 22, borderWidth: 1, paddingHorizontal: 16, justifyContent: 'center', alignItems: 'center' }, chipText: { fontSize: 14, fontWeight: '600', includeFontPadding: false }, body: { fontSize: 16, lineHeight: 26 }, title: { fontSize: 24, fontWeight: '700', lineHeight: 32 } });
