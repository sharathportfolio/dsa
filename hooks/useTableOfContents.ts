'use client';
import {useEffect,useState,type RefObject} from 'react';
export function useTableOfContents(main:RefObject<HTMLElement|null>,path:string){
 const [headings,setHeadings]=useState<{id:string;text:string}[]>([]),[active,setActive]=useState(''),[scrolled,setScrolled]=useState(false);
 useEffect(()=>{const el=main.current;if(!el)return;let hs:HTMLElement[]=[];const sync=()=>{let id=hs[0]?.id||'';const top=el.getBoundingClientRect().top;for(const h of hs){if(h.getBoundingClientRect().top<=top+90)id=h.id}setActive(id);setScrolled(el.scrollTop>260)};const scan=()=>{hs=Array.from(el.querySelectorAll<HTMLElement>('h2[id], h3[id]')).filter(h=>!h.closest('[hidden]'));setHeadings(hs.map(h=>({id:h.id,text:h.textContent||''})));sync()};scan();const obs=new MutationObserver(scan);obs.observe(el,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['hidden']});el.addEventListener('scroll',sync,{passive:true});return()=>{obs.disconnect();el.removeEventListener('scroll',sync)}},[path]);
 return {headings,active,scrolled};
}
