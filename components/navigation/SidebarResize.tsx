'use client';
import type {ShellController} from '@/hooks/useShellController';
export function SidebarResize({width,setWidth}:Pick<ShellController,'width'|'setWidth'> ){
 return <div className="resize" role="separator" tabIndex={0} aria-label="Resize sidebar" aria-orientation="vertical" aria-valuemin={185} aria-valuemax={340} aria-valuenow={width} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();setWidth(w=>Math.max(185,Math.min(340,w+(e.key==='ArrowRight'?10:-10))))}}} onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId)}} onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))setWidth(Math.max(185,Math.min(340,e.clientX-e.currentTarget.parentElement!.getBoundingClientRect().left)))}}/>;
}
