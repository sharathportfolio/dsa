'use client';
import {useEffect,useState} from 'react';
export function useReadingPreferences(){
 const [theme,setTheme]=useState('system'),[font,setFont]=useState(15),[width,setWidth]=useState(248),[ready,setReady]=useState(false);
 useEffect(()=>{try{const p=JSON.parse(localStorage.getItem('recall-preferences')||'{}');if(['dark','light','system'].includes(p.theme))setTheme(p.theme);if(Number.isFinite(p.font))setFont(Math.max(12,Math.min(21,p.font)));if(Number.isFinite(p.width))setWidth(Math.max(185,Math.min(340,p.width)));}catch{}setReady(true);if(process.env.NODE_ENV==='production'&&'serviceWorker'in navigator)navigator.serviceWorker.register('/sw.js').catch(console.warn)},[]);
 useEffect(()=>{if(!ready)return;const media=matchMedia('(prefers-color-scheme: dark)');const sync=()=>document.documentElement.dataset.theme=theme==='system'?(media.matches?'dark':'light'):theme;sync();media.addEventListener('change',sync);try{localStorage.setItem('recall-preferences',JSON.stringify({theme,font,width}))}catch{}return()=>media.removeEventListener('change',sync)},[theme,font,width,ready]);
 return {theme,setTheme,font,setFont,width,setWidth};
}
