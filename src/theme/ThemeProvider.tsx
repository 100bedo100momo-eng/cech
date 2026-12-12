import React,{createContext,useContext,useMemo} from 'react';import {useGlobalSearchParams} from 'expo-router';import {themeFor} from './themes';
const Ctx=createContext(themeFor());
export function ThemeProvider({children}:{children:React.ReactNode}){const p=useGlobalSearchParams<{id?:string}>();const theme=useMemo(()=>themeFor(p.id),[p.id]);return <Ctx.Provider value={theme}>{children}</Ctx.Provider>}
export const useFranchiseTheme=()=>useContext(Ctx);
