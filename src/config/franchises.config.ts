export type FranchiseTheme = {primary:string; secondary:string; accent:string; background:string[]; card:string; font:'condensed'|'cinematic'|'serif'; shape:'sharp'|'cinematic'|'parchment'};
export type Franchise = {id:string; name:{ar:string;en:string}; description:{ar:string;en:string}; collectionIds:number[]; companyIds:number[]; keywordIds:number[]; logo?:string; theme:FranchiseTheme; knownFor?:number[]};
export const FRANCHISES: Franchise[] = [
 {id:'marvel',name:{ar:'عالم مارفل',en:'Marvel Cinematic Universe'},description:{ar:'الأبطال الخارقون والعوالم المتشابكة من مارفل.',en:'Connected superhero stories from Marvel.'},collectionIds:[86311,131292,531241,623911],companyIds:[420],keywordIds:[],theme:{primary:'#E62429',secondary:'#111318',accent:'#F5C451',background:['#351014','#090b12'],card:'#17191f',font:'condensed',shape:'sharp'},knownFor:[1726,1724,299537,1003598]},
 {id:'dc',name:{ar:'عالم دي سي',en:'DC Universe'},description:{ar:'من غوثام إلى متروبوليس، عالم دي سي السينمائي.',en:'From Gotham to Metropolis, the DC universe.'},collectionIds:[263,8537,948485,87096],companyIds:[9993,429],keywordIds:[],theme:{primary:'#0476F2',secondary:'#071426',accent:'#D9E4F2',background:['#0a2342','#090b12'],card:'#111b2b',font:'cinematic',shape:'cinematic'},knownFor:[414906,49521,791373]},
 {id:'harry-potter',name:{ar:'هاري بوتر والعالم السحري',en:'Wizarding World'},description:{ar:'رحلة السحر والصداقة من هوجورتس إلى عالم السحرة.',en:'Magic, friendship and the Wizarding World.'},collectionIds:[1241,435259],companyIds:[174],keywordIds:[],theme:{primary:'#A77A35',secondary:'#241316',accent:'#D8BD79',background:['#382319','#0b0a0d'],card:'#20171a',font:'serif',shape:'parchment'},knownFor:[671,672,673,674]}
];
// Batman and common DC titles are resolved through TMDB search if these ids are unavailable.
const BatmanId = 414906;
export const getFranchise=(id:string)=>FRANCHISES.find(f=>f.id===id)??FRANCHISES[0];
