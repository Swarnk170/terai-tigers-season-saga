import registry from './seasons.json';
import franchise from './franchise.json';
export { registry, franchise };
export interface Player { id: string; name: string | null; photo: string | null; jerseyNumber: number | null; role: string | null; battingStyle: string | null; bowlingStyle: string | null; category: string | null; auctionPrice: number | null; nationality: string | null; hometown: string | null; captain: boolean; viceCaptain: boolean; biography: string | null }
export interface Profile { id: string; name: string; designation: string; photo?: string; biography?: string }
export interface Match { id: string; opponent: string; status: string; date?: string; time?: string; venue?: string; score?: string; opponentScore?: string; result?: string; summary?: string; playerOfMatch?: string; scorecard?: { batting?: { name: string; runs: number; balls: number }[]; bowling?: { name: string; overs: string; wickets: number; runs: number }[] } }
export interface GalleryImage { id: string; src: string; caption: string; category: string }
export interface Article { id: string; title: string; description: string; content: string; cover?: string; date?: string; category: string }
export interface SeasonData { season: { id: string; name: string; status: string }; hero: { eyebrow: string; headline: string; accent: string; description: string }; statistics: { matchesPlayed: number | null; matchesWon: number | null }; achievement: { title: string; description: string }; squad: Player[]; management: Profile[]; matches: Match[]; auction: { status: string | null; purchasedPlayers: number | null; date: string | null; photos: string[] }; awards: { id: string; title: string; recipient: string }[]; gallery: GalleryImage[]; news: Article[]; sponsors: { id: string; name: string; logo: string; category: string; website?: string; description?: string }[]; hallOfFame: Profile[] }
const files = import.meta.glob<SeasonData>('./season[0-9]*.json', { eager: true, import: 'default' });
export function resolveSeason(id?: string) { return registry.seasons.find(s => s.id === id) ?? registry.seasons.find(s => s.id === registry.currentSeasonId) ?? registry.seasons[0]!; }
export function getSeasonData(id?: string): SeasonData {
 const entry = resolveSeason(id);
 const data = files[`./${entry.dataFile}`] ?? files[`./${resolveSeason().dataFile}`];
 if (!data) throw new Error('Current season data is missing');
 return { ...data, squad: data.squad ?? [], management: data.management ?? [], matches: data.matches ?? [], gallery: data.gallery ?? [], news: data.news ?? [], sponsors: data.sponsors ?? [], awards: data.awards ?? [], hallOfFame: data.hallOfFame ?? [] };
}
export function filterPlayers(players: Player[], role: string) { return role === 'All players' ? players : players.filter(p => p.role === role); }
export function franchiseStatistics() {
 const all = registry.seasons.map(s => getSeasonData(s.id));
 return { seasons: all.length, titles: all.filter(s => s.achievement.title === 'Champions').length, finals: all.filter(s => ['Champions','Runners-up'].includes(s.achievement.title)).length };
}
export function contactMailto(email: string | null, values: { name: string; email: string; subject: string; category: string; message: string }) {
 if (!email) return null;
 return `mailto:${email}?subject=${encodeURIComponent(`[${values.category}] ${values.subject}`)}&body=${encodeURIComponent(`${values.message}\n\nFrom: ${values.name}\nEmail: ${values.email}`)}`;
}
