import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { useAccount } from '@/hooks/useAccount';
import { usePublishing } from '@/hooks/usePublishing';
import { interests } from '@/services/catalog';
import { brandedImage } from '@/services/duotone';
import { Button, Chip, Field } from '@/components/ui/Controls';
import { Illustration } from '@/components/ui/Illustration';
import { Masonry } from './CreativeFeed';
import { Panel, DemoNotice } from './Panels';
import { SuccessState } from '@/components/ui/Feedback';
interface PublishFormProps { suggestion?: boolean }
export function PublishForm({ suggestion = false }: PublishFormProps) {
 const { theme } = useAccount(); const form = usePublishing();
 return <View style={styles.form}><View style={styles.hero}><Illustration kind={suggestion ? 'notebook' : 'brush'} size={130}/><Text style={[styles.heroTitle, { color: theme.text }]}>{suggestion ? 'A better world starts with a question.' : 'Give your creativity a home.'}</Text></View>{!suggestion ? <><Button title={form.image ? 'Change image' : 'Upload image'} secondary icon="upload" onPress={form.pick}/>{form.image ? <Image source={{ uri: brandedImage(form.image) }} contentFit="cover" transition={200} style={styles.preview}/> : <DemoNotice>Upload an image to publish artwork. Images use the existing FIKROVA brand-tonal presentation.</DemoNotice>}</> : null}<Field label={suggestion ? 'Problem title' : 'Title'} value={form.title} onChangeText={form.setTitle} placeholder={suggestion ? 'What could work better?' : 'Name your creative project'}/><Field label="Description" value={form.description} onChangeText={form.setDescription} multiline placeholder={suggestion ? 'Describe the problem, who it affects, and why it matters.' : 'Tell the story behind your work.'}/><Text style={[styles.label, { color: theme.text }]}>Category</Text><View style={styles.categoryBar}><FlatList horizontal data={interests} showsHorizontalScrollIndicator={false} keyExtractor={item => item} contentContainerStyle={{ gap: 8 }} renderItem={({ item }) => <Chip label={item} selected={form.category === item} onPress={() => form.setCategory(item)}/>} /></View>{!suggestion ? <Field label="Tags" value={form.tags} onChangeText={form.setTags} placeholder="abstract, design, inspiration"/> : null}{form.error ? <Text accessibilityRole="alert" style={[styles.feedback, { color: theme.accent }]}>{form.error}</Text> : null}{form.success ? <SuccessState message={form.success}/> : null}<Button title={suggestion ? 'Submit' : 'Publish'} icon={suggestion ? 'send' : 'arrow-up-right'} onPress={() => form.publish(suggestion)}/><DemoNotice>Published on this device · No files or suggestions are sent to a server.</DemoNotice></View>;
}
export function Work() {
 const { data, theme } = useAccount(); const [adding, setAdding] = useState(false);
 return <View style={styles.form}><View style={styles.workHeader}><Button title={adding ? 'Close editor' : 'Add artwork'} secondary icon={adding ? 'x' : 'plus'} onPress={() => setAdding(!adding)}/><Text style={[styles.count, { color: theme.subtle }]}>{data.artworks.length} WORKS</Text></View>{adding ? <PublishForm/> : null}<Masonry items={data.artworks} empty="Your first creative project belongs here. Tap + Add artwork to publish it."/></View>;
}
export function VisitorSuggestions() {
 const { data, theme } = useAccount();
 return <View style={styles.form}><PublishForm suggestion/><Text style={[styles.heroTitle, { color: theme.text }]}>Your shared problems</Text><FlatList data={data.suggestions} scrollEnabled={false} keyExtractor={item => item.id} contentContainerStyle={{ gap: 16 }} renderItem={({ item }) => <Panel title={item.title}><Text style={[styles.feedback, { color: theme.subtle }]}>{item.description}</Text><Text style={[styles.count, { color: theme.subtle }]}>{item.category}</Text></Panel>}/></View>;
}
const styles = StyleSheet.create({ form: { gap: 20 }, hero: { alignItems: 'center', gap: 12 }, heroTitle: { fontSize: 23, lineHeight: 31, fontWeight: '600', letterSpacing: -.5, textAlign: 'center' }, preview: { height: 270, width: '100%', borderRadius: 24 }, label: { fontSize: 15, fontWeight: '600' }, categoryBar: { minHeight: 44 }, feedback: { fontSize: 16, lineHeight: 27 }, workHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 }, count: { fontSize: 11, letterSpacing: 1 } });
