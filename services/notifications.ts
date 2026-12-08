import { AppData, AppNotification, NotificationKind, Role } from './types';
const examples: [NotificationKind, string, string, string][] = [
 ['job', 'A creative opportunity', 'Example: a remote product design opportunity is available.', 'jobs'],
 ['founder', 'Meet a founder', 'Example: Noah is building tools for independent creatives.', 'discover'],
 ['investor', 'Meet an investor', 'Example: Maya invests in creative technology.', 'matching'],
 ['connection', 'Connection request', 'Example: a community member wants to connect.', 'discover'],
 ['accepted', 'Connection accepted', 'Example of an accepted request. No live request was accepted.', 'discover'],
 ['message', 'New conversation', 'Example: discuss a startup summary privately.', 'chat'],
 ['interest', 'Interest in a startup', 'Example: an investor requested more information about a public summary.', 'startups'],
 ['project', 'Project update', 'Example: a founder published a new public project summary.', 'startups'],
];
const creative: [NotificationKind, string, string, string][] = [
 ['artwork', 'New artwork shared', 'Example: a creator shared a new study.', 'feed'],
 ['like', 'Artwork appreciation', 'Example: someone liked your creative work.', 'work'],
 ['comment', 'A new comment', 'Example: a creator left feedback on your artwork.', 'work'],
 ['follow', 'A new follower', 'Example: someone followed your creative profile.', 'discover'],
 ['connection', 'Creative connection', 'Example: a visitor wants to exchange ideas.', 'discover'],
 ['inspiration', 'Creative inspiration', 'Example: explore a new mood board from your creative circle.', 'feed'],
];
export function notificationExamples(role: Role): AppNotification[] {
 return (role === 'Visitor' ? creative : examples).map(([kind, title, description, section], index) => ({ id: `example-${role}-${kind}`, role, kind, title, description, section, createdAt: `2026-12-08T${String(10 + index).padStart(2, '0')}:00:00Z`, read: false, demo: true }));
}
export function roleNotifications(data: AppData) {
 const examples = notificationExamples(data.role).map(n => ({ ...n, read: data.dismissedNotifications.includes(n.id) || data.notificationsRead }));
 return [...data.notifications.filter(n => n.role === data.role), ...examples];
}
export const notificationIcons: Record<NotificationKind, 'briefcase' | 'user' | 'users' | 'check-circle' | 'message-circle' | 'heart' | 'bell' | 'image' | 'user-plus' | 'feather'> = { job: 'briefcase', founder: 'user', investor: 'users', connection: 'user-plus', accepted: 'check-circle', message: 'message-circle', interest: 'heart', project: 'bell', artwork: 'image', like: 'heart', comment: 'message-circle', follow: 'user-plus', inspiration: 'feather' };
