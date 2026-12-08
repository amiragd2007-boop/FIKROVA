import { Platform } from 'react-native';
export async function importDeviceContacts() {
 if (Platform.OS === 'web') throw new Error('Contact access is available on supported iOS and Android builds, not the web preview.');
 // Support both classic Expo Contacts and the newer Contact API without assuming SDK version.
 const Contacts = await import('expo-contacts') as unknown as {
  requestPermissionsAsync: () => Promise<{ status: string }>;
  getContactsAsync?: (options: { fields: string[]; pageSize: number }) => Promise<{ data: { id?: string; name?: string }[] }>;
  Contact?: { getAllDetails: (fields: string[], options: { limit: number }) => Promise<{ id: string; fullName?: string }[]> };
  ContactField?: { FULL_NAME: string };
 };
 const permission = await Contacts.requestPermissionsAsync();
 if (permission.status !== 'granted') throw new Error('Contact permission was not granted. No contacts were imported.');
 if (Contacts.getContactsAsync) {
  const result = await Contacts.getContactsAsync({ fields: ['name'], pageSize: 1000 });
  return result.data.filter(c => Boolean(c.id && c.name)).map(c => ({ id: c.id || '', name: c.name || '' }));
 }
 if (Contacts.Contact && Contacts.ContactField) {
  const details = await Contacts.Contact.getAllDetails([Contacts.ContactField.FULL_NAME], { limit: 1000 });
  return details.filter(c => Boolean(c.id && c.fullName)).map(c => ({ id: c.id, name: c.fullName || '' }));
 }
 throw new Error('Contact import is unavailable in this build.');
}
