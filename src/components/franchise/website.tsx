import { Navbar, Footer } from './layout';
import { Hero, Overview, TrophyRoom } from './home';
import { Squad } from './squad';
import { MatchCenter, Management, Gallery, News, Sponsors, Contact } from './sections';
import { getSeasonData } from '@/data/season-utils';
export function Website({seasonId}:{seasonId?:string}) {const data=getSeasonData(seasonId);return <><a href="#main" className="skip-link">Skip to content</a><Navbar seasonId={data.season.id}/><main id="main" key={data.season.id}><Hero data={data}/><Overview data={data}/><Squad data={data}/><MatchCenter data={data}/><TrophyRoom/><Management data={data}/><Gallery data={data}/><News data={data}/><Sponsors data={data}/><Contact/></main><Footer/></>;}
