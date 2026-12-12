import {FRANCHISES,FranchiseTheme} from '../config/franchises.config';
export const BASE_THEME:FranchiseTheme={primary:'#9B75FF',secondary:'#141521',accent:'#F4C76B',background:['#201a39','#090b12'],card:'#171923',font:'cinematic',shape:'cinematic'};
export const themeFor=(id?:string)=>FRANCHISES.find(x=>x.id===id)?.theme??BASE_THEME;
