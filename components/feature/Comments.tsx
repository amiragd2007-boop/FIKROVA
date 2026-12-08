import { useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useAccount } from '@/hooks/useAccount';
import { useAppActions } from '@/hooks/useAppActions';
import { timeLabel } from '@/services/activity';
import { Button, Field } from '@/components/ui/Controls';
import { spacing } from '@/constants/theme';
interface CommentsProps { itemId: string }
export function Comments({ itemId }: CommentsProps) {
 const { data, theme } = useAccount(); const { comment } = useAppActions(); const [text, setText] = useState('');
 const comments = data.comments[itemId] || [];
 return <View style={styles.container}><Text style={[styles.heading, { color: theme.text }]}>Comments · {comments.length}</Text><FlatList data={comments} scrollEnabled={false} keyExtractor={item => item.id} contentContainerStyle={styles.container} renderItem={({ item }) => <View style={[styles.comment, { borderColor: theme.border }]}><Text style={[styles.author, { color: theme.text }]}>{item.author} · {timeLabel(item.createdAt)}</Text><Text style={[styles.body, { color: theme.text }]}>{item.text}</Text></View>}/><Field label="Your comment" value={text} onChangeText={setText} maxLength={1000} multiline placeholder="Share a constructive thought"/><Button title="Post comment" secondary compact icon="message-circle" disabled={!text.trim() || data.frozen} onPress={() => { comment(itemId, text); setText(''); }}/></View>;
}
const styles = StyleSheet.create({ container: { gap: spacing.md }, heading: { fontSize: 18, fontWeight: '600' }, comment: { gap: spacing.sm, borderTopWidth: 1, paddingTop: spacing.md }, author: { fontSize: 12, lineHeight: 20 }, body: { fontSize: 16, lineHeight: 26 } });
