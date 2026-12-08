import * as ImagePicker from 'expo-image-picker';
import * as DocumentPicker from 'expo-document-picker';
import { people } from './catalog';
import { Attachment, ChatMessage, Role } from './types';
export const visitorPeople = [
 { id: 'sara', name: 'Sara Mansour', role: 'Visitor', title: 'Illustrator & visual storyteller', industry: 'Illustration', stage: '', amount: '', score: 0, bio: 'Sharing sketchbook studies and stories through color.', interests: ['Illustration', 'Digital Art'] },
 { id: 'leo', name: 'Leo Park', role: 'Visitor', title: 'Independent product artist', industry: 'Product Design', stage: '', amount: '', score: 0, bio: 'Exploring sculptural objects and everyday rituals.', interests: ['Product Design', 'Photography'] },
];
export function communityPeople() { return [...people.map(p => ({ ...p, interests: [p.industry] })), ...visitorPeople]; }
export function inboxPeople(role: Role) { return communityPeople().filter(p => p.role === (role === 'Founder' ? 'Investor' : role === 'Investor' ? 'Founder' : 'Visitor')); }
export function threadKey(role: Role, person: string) { return `${role}:${person}`; }
export function introductoryMessage(role: Role, name: string): ChatMessage {
 return { id: `intro-${role}-${name}`, mine: false, text: role === 'Founder' ? `Example conversation with ${name}: I would like to learn about your public startup summary. You can share a pitch deck privately here. This is not a real investor message.` : role === 'Investor' ? `Example conversation with ${name}: I am exploring funding and partnership opportunities. We can review a public summary here. This is not a real founder message.` : `Example creative chat with ${name}: Share your artwork, images, or inspiration. Messages stay on this device.` };
}
export async function pickAttachment(pitch = false): Promise<Attachment | null> {
 const result = await DocumentPicker.getDocumentAsync({ type: pitch ? ['application/pdf', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.ms-powerpoint'] : '*/*', copyToCacheDirectory: true });
 if (result.canceled || !result.assets?.[0]) return null;
 const file = result.assets[0];
 if ((file.size || 0) > 5 * 1024 * 1024) throw new Error('Choose a file smaller than 5 MB for this local prototype.');
 return { name: file.name, uri: file.uri, size: file.size, type: pitch ? 'pitch' : 'file' };
}
export async function pickImage(): Promise<Attachment | null> {
 const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
 if (!permission.granted) throw new Error('Photo permission is required to select an image.');
 const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: .5, base64: true });
 if (result.canceled || !result.assets?.[0]) return null;
 const file = result.assets[0];
 if ((file.fileSize || 0) > 4 * 1024 * 1024 || (file.base64?.length || 0) > 6 * 1024 * 1024) throw new Error('Choose an image smaller than 4 MB.');
 if (!file.base64) throw new Error('Unable to prepare the image for local storage and brand rendering. Try selecting another image.');
 return { type: 'image', name: file.fileName || 'Shared image', uri: `data:${file.mimeType || 'image/jpeg'};base64,${file.base64}` };
}
