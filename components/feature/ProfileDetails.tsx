import { useState } from 'react';
import { Linking, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAccount } from '@/hooks/useAccount';
import { Button, Field } from '@/components/ui/Controls';
import { Illustration } from '@/components/ui/Illustration';
import { Panel, DemoNotice } from './Panels';
import { Masonry } from './CreativeFeed';
import { artworks } from '@/services/catalog';
import { PublicStartupDetail } from './Startups';
export function EditProfile() {
 const { data, update, theme } = useAccount(); const [name, setName] = useState(data.name); const [title, setTitle] = useState(data.title); const [bio, setBio] = useState(data.bio); const [error, setError] = useState('');
 return <View style={styles.container}><View style={styles.hero}><Illustration kind={data.role.toLowerCase()} size={135}/></View><Field label="Full name" value={name} onChangeText={setName}/><Field label="Professional title" value={title} onChangeText={setTitle}/><Field label="Biography" value={bio} onChangeText={setBio} multiline/>{error ? <Text style={{ color: theme.text }}>{error}</Text> : null}<Button title="Save changes" onPress={() => { if (!name.trim()) { setError('Add your name before saving.'); return; } update({ name: name.trim(), title: title.trim(), bio: bio.trim() }); router.back(); }}/></View>;
}
export function Cv() { const { data, theme } = useAccount(); return <View style={styles.container}><Panel title={data.name} subtitle={data.title}><Text style={[styles.body, { color: theme.subtle }]}>{data.bio}</Text><Text style={[styles.section, { color: theme.text }]}>Experience</Text><Text style={[styles.body, { color: theme.subtle }]}>{data.role === 'Investor' ? 'Investor · Creative ventures' : 'Founder · ' + data.project}{ '\n' }2024 – Present{ '\n\n' }Building creative ecosystems and meaningful products with a focus on {data.industry.toLowerCase()}.</Text><Text style={[styles.section, { color: theme.text }]}>Skills</Text><Text style={[styles.body, { color: theme.subtle }]}>Product strategy · Design thinking · Leadership{ '\n' }Pitch development · Creative collaboration</Text></Panel><Button title="Edit personal information" secondary onPress={() => router.push('/detail/edit')}/><DemoNotice>Sample CV layout personalized with your account details.</DemoNotice></View>; }
export function Portfolio() { const { data } = useAccount(); return <View style={styles.container}><DemoNotice>Your published work and sample creative projects.</DemoNotice><Masonry items={[...data.artworks, ...artworks.slice(0, 4)]}/></View>; }
export function SocialLinks() {
 const { theme } = useAccount(); const [error, setError] = useState('');
 return <View style={styles.container}><DemoNotice>Example social links · These open the public platform, not a claimed user account.</DemoNotice>{[{ name: 'LinkedIn', url: 'https://www.linkedin.com' }, { name: 'Behance', url: 'https://www.behance.net' }, { name: 'Instagram', url: 'https://www.instagram.com' }].map(link => <Button key={link.name} title={link.name} secondary icon="external-link" onPress={async () => { try { await Linking.openURL(link.url); } catch { setError('Unable to open this link on your device.'); } }}/>) }{error ? <Text style={{ color: theme.text }}>{error}</Text> : null}</View>;
}
export function StartupDetail() { return <PublicStartupDetail/>; }
const styles = StyleSheet.create({ container: { gap: 20 }, hero: { alignItems: 'center', gap: 12 }, name: { fontSize: 30, fontWeight: '700', letterSpacing: -.8 }, body: { fontSize: 16, lineHeight: 28 }, section: { fontSize: 18, fontWeight: '600', lineHeight: 26 } });
