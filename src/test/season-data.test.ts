import { describe, it, expect } from 'vitest';
import { getSeasonData, resolveSeason, filterPlayers, franchiseStatistics, contactMailto, registry } from '@/data/season-utils';
describe('franchise season rules',()=>{
 it('opens Season 3 by default',()=>expect(getSeasonData().season.id).toBe('3'));
 it('falls back from invalid seasons to current season',()=>expect(getSeasonData('999').season.id).toBe('3'));
 it('keeps 13 unnamed purchased players without invented roles or prices',()=>{const s=getSeasonData('3');expect(s.squad).toHaveLength(13);expect(new Set(s.squad.map(p=>p.id)).size).toBe(13);expect(s.squad.every(p=>p.name===null&&p.role===null&&p.auctionPrice===null&&p.photo===null)).toBe(true);expect(s.auction.status).toBe('completed');});
 it('never leaks the current squad into historical seasons',()=>{expect(getSeasonData('1').squad).toHaveLength(0);expect(getSeasonData('2').squad).toHaveLength(0);});
 it('preserves the verified championship history',()=>{expect(getSeasonData('1').achievement.title).toBe('Champions');expect(getSeasonData('2').achievement.title).toBe('Runners-up');expect(franchiseStatistics()).toEqual({seasons:3,titles:1,finals:2});});
 it('shows no player in an unverified role filter',()=>{expect(filterPlayers(getSeasonData('3').squad,'Bowler')).toHaveLength(0);expect(filterPlayers(getSeasonData('3').squad,'All players')).toHaveLength(13);});
 it('keeps unprovided match records and management empty per season',()=>{for(const id of ['1','2','3']){expect(getSeasonData(id).matches).toEqual([]);expect(getSeasonData(id).management).toEqual([]);}});
 it('requires a configured contact email and encodes draft fields',()=>{const values={name:'Fan',email:'fan@example.com',subject:'Hello & Tigers',category:'General',message:'Go Tigers!'};expect(contactMailto(null,values)).toBeNull();const url=contactMailto('team@example.com',values);expect(url).toContain('mailto:team@example.com?');expect(url).toContain('Hello%20%26%20Tigers');});
 it('resolves a future registry entry without closed season IDs',()=>{const future={id:'4',name:'Season 4',year:null,status:'current',dataFile:'season4.json'};registry.seasons.push(future);try{expect(resolveSeason('4')).toEqual(future);}finally{registry.seasons.pop();}});
});
