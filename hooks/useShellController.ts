'use client';
import {usePathname,useRouter} from 'next/navigation';
import {useEffect,useMemo,useRef,useState} from 'react';
import {useReducedMotion} from 'framer-motion';
import {rankSearch} from '@/lib/shared.mjs';
import type {Entry} from '@/lib/content';
import {useReadingPreferences} from './useReadingPreferences';
import {useTableOfContents} from './useTableOfContents';
export function useShellController(entries:Entry[]){
 const path=usePathname(),router=useRouter(),main=useRef<HTMLElement>(null),searchInput=useRef<HTMLInputElement>(null),searchButton=useRef<HTMLButtonElement>(null);const reduced=useReducedMotion();
 const {theme,setTheme,font,setFont,width,setWidth}=useReadingPreferences();
 const [closed,setClosed]=useState(false),[focus,setFocus]=useState(false),[mobile,setMobile]=useState(false),[open,setOpen]=useState<string[]>([]),[search,setSearch]=useState(false),[query,setQuery]=useState(''),[selected,setSelected]=useState(0),[help,setHelp]=useState(false);
 const {headings,active,scrolled}=useTableOfContents(main,path);
 const results=useMemo(()=>rankSearch(entries,query).slice(0,25),[entries,query]);
 useEffect(()=>{setMobile(false);setSearch(false);setQuery('');setSelected(0);const group=path.split('/')[1];if(group)setOpen(prev=>prev.includes(group)?prev:[...prev,group]);main.current?.scrollTo(0,0);},[path]);
 useEffect(()=>{if(search)searchInput.current?.focus()},[search]);
 useEffect(()=>{const onKey=(e:KeyboardEvent)=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();setSearch(v=>!v);return}if(e.key==='Escape'){setSearch(false);setHelp(false);setMobile(false);return}if((e.target as HTMLElement)?.matches('input,textarea,select,[contenteditable]')||search||help)return;if(e.key.toLowerCase()==='f'&&!e.metaKey&&!e.ctrlKey&&!e.altKey)setFocus(v=>!v);if(e.altKey&&e.key==='ArrowUp'){e.preventDefault();main.current?.scrollTo({top:0,behavior:'smooth'})}};document.addEventListener('keydown',onKey);return()=>document.removeEventListener('keydown',onKey)},[search,help]);
 const jump=(id:string)=>{const h=document.getElementById(id);if(h){const d=h.closest('details');if(d)d.open=true;h.scrollIntoView({behavior:reduced?'instant':'smooth',block:'start'});history.replaceState(null,'','#'+encodeURIComponent(id));}};
 const closeSearch=()=>{setSearch(false);searchButton.current?.focus()};
 return {entries,path,router,main,searchInput,searchButton,reduced,theme,setTheme,font,setFont,width,setWidth,closed,setClosed,focus,setFocus,mobile,setMobile,open,setOpen,headings,active,scrolled,search,setSearch,query,setQuery,selected,setSelected,help,setHelp,results,jump,closeSearch};
}
export type ShellController=ReturnType<typeof useShellController>;
