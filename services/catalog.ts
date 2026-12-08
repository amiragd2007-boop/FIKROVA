import { Artwork } from './types';
export const interests = ['Graphic Design', 'Product Design', 'Fashion Design', 'Interior Design', 'Architecture', 'Photography', 'Digital Art', 'Illustration', 'Painting', 'Crafts', 'Visual Communication', 'Creative Technology'];
export const services = [
 { id: 'coach', title: 'AI Coach', description: 'Turn your vision into a stronger pitch.', art: 'robot', tag: 'BUILD CONFIDENCE' },
 { id: 'matching', title: 'AI Matching', description: 'The right capital. The right connection.', art: 'puzzle', tag: 'FIND YOUR FIT' },
 { id: 'discover', title: 'Discover', description: 'Meet the people behind the next big idea.', art: 'search', tag: 'GROW YOUR CIRCLE' },
 { id: 'suggestions', title: 'Suggestions', description: 'Real problems. Meaningful possibilities.', art: 'notebook', tag: 'SPARK AN IDEA' },
 { id: 'masterclass', title: 'Masterclass', description: 'Small lessons for your next big move.', art: 'book', tag: 'KEEP LEARNING' },
 { id: 'jobs', title: 'Jobs', description: 'Make your next opportunity count.', art: 'briefcase', tag: 'FIND OPPORTUNITY' },
];
export const profileServices = [
 { id: 'partnership', title: 'Partnership', description: 'Build something together.', art: 'handshake' },
 { id: 'fundability', title: 'Findability', description: 'Your funding-readiness test.', art: 'check' },
 { id: 'saved', title: 'Saved', description: 'Keep your inspiration close.', art: 'bookmark' },
 { id: 'insights', title: 'Insights', description: 'See the impact of your ideas.', art: 'trend' },
];
export const visitorServices = [
 { id: 'work', title: 'Work', description: 'Your creative collection.', art: 'brush' },
 { id: 'insights', title: 'Insights', description: 'Your creativity, in numbers.', art: 'trend' },
 { id: 'saved', title: 'Saved', description: 'A collection of possibilities.', art: 'bookmark' },
 { id: 'submit', title: 'Suggestions', description: 'Turn a problem into a possibility.', art: 'notebook' },
];
export const people = [
 { id: 'maya', name: 'Maya Chen', role: 'Investor', title: 'Partner · Horizon Ventures', industry: 'Creative Technology', stage: 'Seed', amount: '$100k – $500k', score: 98, bio: 'Backing bold founders building tools for the next generation of creators.' },
 { id: 'omar', name: 'Omar Khalil', role: 'Investor', title: 'Angel investor · Design & SaaS', industry: 'Product Design', stage: 'Pre-seed', amount: '$50k – $250k', score: 94, bio: 'Designer turned investor. I invest in intuitive products and resilient teams.' },
 { id: 'elena', name: 'Elena Rossi', role: 'Investor', title: 'Managing partner · Forma Capital', industry: 'Fashion Design', stage: 'Seed', amount: '$250k – $1M', score: 91, bio: 'Helping creative businesses become sustainable, global companies.' },
 { id: 'noah', name: 'Noah Williams', role: 'Founder', title: 'Founder · Canvas Collective', industry: 'Digital Art', stage: 'Seed', amount: '$300k', score: 89, bio: 'Making it easier for independent creatives to build thriving businesses.' },
 { id: 'lina', name: 'Lina Hassan', role: 'Founder', title: 'Founder · Roomly', industry: 'Interior Design', stage: 'Pre-seed', amount: '$150k', score: 87, bio: 'Reimagining how people create spaces that feel like home.' },
];
export const artworks: Artwork[] = [
 { id: 'a1', title: 'Forms of possibility', creator: 'Maya Chen', category: 'Digital Art', height: 260, kind: 0, description: 'A study of soft geometry, light, and the spaces between ideas.', tags: ['3D', 'abstract', 'geometry'] },
 { id: 'a2', title: 'The quiet architecture', creator: 'Lina Hassan', category: 'Architecture', height: 190, kind: 1, description: 'Exploring sculptural spaces through a restrained palette and generous proportions.', tags: ['space', 'architecture'] },
 { id: 'a3', title: 'Golden hour studies', creator: 'Noah Williams', category: 'Painting', height: 210, kind: 2, description: 'A warm abstract painting about the optimism of a new beginning.', tags: ['painting', 'abstract'] },
 { id: 'a4', title: 'Objects with intention', creator: 'Elena Rossi', category: 'Product Design', height: 280, kind: 3, description: 'A collection of sculptural objects designed to make everyday rituals special.', tags: ['objects', 'design'] },
 { id: 'a5', title: 'A different perspective', creator: 'Omar Khalil', category: 'Graphic Design', height: 250, kind: 4, description: 'An experimental poster composition exploring contrast and rhythm.', tags: ['poster', 'graphic'] },
 { id: 'a6', title: 'Soft structures', creator: 'Maya Chen', category: 'Fashion Design', height: 195, kind: 5, description: 'A material mood board for an expressive, flowing collection.', tags: ['moodboard', 'textile'] },
 { id: 'a7', title: 'Lines in motion', creator: 'Lina Hassan', category: 'Illustration', height: 230, kind: 6, description: 'Sketchbook gestures translated into an expressive digital composition.', tags: ['sketch', 'drawing'] },
 { id: 'a8', title: 'Future, together', creator: 'Noah Williams', category: 'Creative Technology', height: 270, kind: 7, description: 'A presentation exploring how creative technology connects people and ideas.', tags: ['presentation', 'future'] },
 { id: 'a9', title: 'Light through form', creator: 'Maya Chen', category: 'Photography', height: 240, kind: 3, description: 'A stylized studio light study using sculptural objects.', tags: ['light', 'studio'] },
 { id: 'a10', title: 'Handmade horizons', creator: 'Elena Rossi', category: 'Crafts', height: 190, kind: 5, description: 'A tactile arrangement inspired by hand-built materials.', tags: ['craft', 'texture'] },
 { id: 'a11', title: 'Space to breathe', creator: 'Lina Hassan', category: 'Interior Design', height: 280, kind: 1, description: 'An interior concept defined by sculptural quietness.', tags: ['interior', 'concept'] },
 { id: 'a12', title: 'Meaning in motion', creator: 'Omar Khalil', category: 'Visual Communication', height: 210, kind: 4, description: 'A visual system exploring how ideas travel.', tags: ['identity', 'communication'] },
];
export const seedSuggestions = [
 { id: 's1', title: 'Creative tools should be accessible', description: 'Freelance designers need affordable tools that work together without five separate subscriptions.', category: 'Creative Technology', author: 'Lina Hassan' },
 { id: 's2', title: 'Less waste, better packaging', description: 'Every online order brings too much packaging. Could reusable delivery packaging become the default?', category: 'Product Design', author: 'Noah Williams' },
 { id: 's3', title: 'Finding spaces that inspire', description: 'Local makers struggle to find affordable shared studios with flexible, short-term access.', category: 'Architecture', author: 'Maya Chen' },
];
export const jobs = [
 { id: 'j1', title: 'Senior Product Designer', company: 'StudioNova', type: 'Full-time', location: 'Remote', salary: '$80k – $110k', description: 'Shape a creative platform from discovery through launch. Experience with product design, prototyping, and user research.' },
 { id: 'j2', title: 'Brand & Visual Designer', company: 'Forma Studio', type: 'Freelance', location: 'Remote', salary: '$60 – $90 / hr', description: 'Develop expressive visual identities for early-stage startups. Share a portfolio with three recent brand projects.' },
 { id: 'j3', title: 'Community Lead', company: 'Canvas Collective', type: 'Part-time', location: 'Hybrid', salary: '$35k – $45k', description: 'Build a thoughtful community of founders and creators. Facilitate events, collaborations, and member conversations.' },
];
export const lessons = [
 { id: 'l1', title: 'A pitch that opens doors', type: 'Short lesson', time: '6 min', content: 'Start with the problem\n\nDescribe one real customer and the challenge they face. Be specific about frequency and cost.\n\nMake your solution memorable\n\nExplain your product in a sentence. Show the outcome, not every feature.\n\nClose with a clear ask\n\nState your funding goal, what it unlocks, and the milestone investors should expect.' },
 { id: 'l2', title: 'Your investor presentation', type: 'Tutorial', time: '12 min', content: 'The 10-slide story\n\n1. Vision\n2. Problem\n3. Solution\n4. Market\n5. Product demo\n6. Business model\n7. Traction\n8. Competition\n9. Team\n10. Funding ask\n\nKeep one idea per slide. Use evidence instead of adjectives. Rehearse a five-minute and a ten-minute version.' },
 { id: 'l3', title: 'The essential pitch deck', type: 'Pitch deck template', time: 'Template', content: 'PROJECT: [Your company]\nVISION: [Your one-sentence purpose]\nCUSTOMER: [Who needs this]\nPROBLEM: [What they struggle with]\nSOLUTION: [Your differentiated approach]\nMARKET: [Reachable market size]\nTRACTION: [Evidence so far]\nBUSINESS MODEL: [How you earn]\nTEAM: [Why your team]\nASK: [Amount + milestones]\n\nCopy and replace the brackets to build your first draft.' },
 { id: 'l4', title: 'An email investors will read', type: 'Investor email template', time: 'Template', content: 'Subject: [Company] — [traction] in [market]\n\nHi [Name],\n\nYour investment in [relevant company] inspired me to reach out. We are building [one-sentence description] for [customer].\n\nWe have achieved [one meaningful metric] and are raising [amount] to reach [milestone].\n\nWould you be open to a 20-minute conversation next week?\n\nBest,\n[Your name]\n[Deck link]' },
];
