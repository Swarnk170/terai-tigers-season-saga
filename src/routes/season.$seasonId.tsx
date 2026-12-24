import { createFileRoute } from '@tanstack/react-router';
import { Website } from '@/components/franchise/website';
import { getSeasonData } from '@/data/season-utils';
import stadium from '@/assets/terai-stadium.asset.json';
export const Route=createFileRoute('/season/$seasonId')({head:({params})=>{const data=getSeasonData(params.seasonId);return {meta:[{title:`${data.season.name} | Terai Tigers Official Archive`},{name:'description',content:data.hero.description},{property:'og:title',content:`Terai Tigers · ${data.season.name}`},{property:'og:description',content:data.hero.description},{property:'og:type',content:'website'},{property:'og:image',content:stadium.url},{name:'twitter:image',content:stadium.url},{name:'twitter:card',content:'summary_large_image'}]};},component:SeasonPage});
function SeasonPage(){const {seasonId}=Route.useParams();return <Website seasonId={seasonId}/>;}
