'use client';
import {Glyph} from '@/components/ui/Glyph';
import type {ShellController} from '@/hooks/useShellController';
export function BackToTop({scrolled,main}:Pick<ShellController,'scrolled'|'main'> ){
 return <>{scrolled&&<button className="icon-button backtop" aria-label="Back to top" onClick={()=>main.current?.scrollTo({top:0,behavior:'smooth'})}><Glyph name="up"/></button>}</>;
}
