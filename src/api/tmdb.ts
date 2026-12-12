export const IMG='https://image.tmdb.org/t/p/';
import {useCineStore} from '../store/useCineStore';
const getKey=()=>process.env.EXPO_PUBLIC_TMDB_KEY||useCineStore.getState().tmdbKey||'';
export type Media={id:number; title?:string;name?:string;overview?:string;poster_path?:string|null;backdrop_path?:string|null;release_date?:string;first_air_date?:string;vote_average?:number;genre_ids?:number[];runtime?:number;media_type?:'movie'|'tv'|'person';[key:string]:any};
const cache=new Map<string,any>();
export async function tmdb<T=any>(path:string,params:Record<string,string|number|undefined>={}):Promise<T>{
 const key=getKey();
 const query=new URLSearchParams({api_key:key,language:'ar',...Object.fromEntries(Object.entries(params).filter(([,v])=>v!==undefined).map(([k,v])=>[k,String(v)]))});
 const url=`https://api.themoviedb.org/3${path}?${query}`; if(cache.has(url))return cache.get(url);
 if(!key)throw new Error('أضف مفتاح TMDB من الإعدادات');
 const response=await fetch(url); if(!response.ok)throw new Error(`TMDB ${response.status}`); let data=await response.json();
 if(Array.isArray(data.results)){data.results=data.results.map((x:Media)=>({...x,media_type:x.media_type??(path.includes('/tv')?'tv':'movie')}));}
 const missing=Array.isArray(data.results)?data.results.some((x:Media)=>!x.overview):!data.overview;
 if(missing && (params.language??'ar')==='ar'){try{const enQuery=new URLSearchParams({api_key:key,language:'en-US',...Object.fromEntries(Object.entries(params).filter(([k,v])=>k!=='language'&&v!==undefined).map(([k,v])=>[k,String(v)]))});const enRes=await fetch(`https://api.themoviedb.org/3${path}?${enQuery}`);if(enRes.ok){const en=await enRes.json();if(Array.isArray(data.results)){const lookup=new Map<number,Media>((en.results??[]).map((x:Media)=>[x.id,x]));data.results=data.results.map((x:Media)=>{const e=lookup.get(x.id);return {...x,...(!x.overview?{overview:e?.overview}:{}),...(!x.title&&!x.name?{title:e?.title,name:e?.name}:{})}});}else data={...data,...(!data.overview?{overview:en.overview}:{}),...(!data.title&&!data.name?{title:en.title,name:en.name}:{})};}}catch{}}
 cache.set(url,data); return data;
}
export const img=(path?:string|null,size='w500')=>path?`${IMG}${size}${path}`:undefined;
export async function searchAll(q:string){if(!q.trim())return []; const d=await tmdb<{results:(Media & {media_type?:string})[]}>('/search/multi',{query:q,include_adult:0}); return d.results as Media[];}
export async function details(type:'movie'|'tv',id:number){try{return await tmdb<Media>(`/${type}/${id}`,{append_to_response:'credits,videos,similar,watch/providers,external_ids'} as any)}catch{return tmdb<Media>(`/${type}/${id}`,{append_to_response:'credits,videos,similar'})}}
export async function franchiseTitles(companyIds:number[],collectionIds:number[]){const results:Media[]=[];for(const id of collectionIds){try{const c=await tmdb<any>(`/collection/${id}`);results.push(...(c.parts??[]).map((x:Media)=>({...x,media_type:'movie'})))}catch{}} for(const id of companyIds){try{const c=await tmdb<any>('/discover/movie',{with_companies:id,sort_by:'popularity.desc'});results.push(...c.results)}catch{}} return [...new Map(results.map(x=>[x.id,x])).values()];}
