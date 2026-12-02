'use client';
import {Glyph} from '@/components/ui/Glyph';
import type {ShellController} from '@/hooks/useShellController';
export function KeyboardShortcuts({help,setHelp}:Pick<ShellController,'help'|'setHelp'> ){
 return <>{help&&<div className="overlay" onClick={()=>setHelp(false)}><div className="dialog" role="dialog" aria-modal="true" aria-label="Keyboard shortcuts" onClick={e=>e.stopPropagation()}><div className="flex justify-between"><h2>Keyboard shortcuts</h2><button className="icon-button" aria-label="Close shortcuts" onClick={()=>setHelp(false)}><Glyph name="x"/></button></div><p>Ctrl / Cmd + K — Search</p><p>↑ / ↓, Enter — Navigate results</p><p>F — Focus mode</p><p>Alt + ↑ — Back to top</p><p>Esc — Close dialog</p></div></div>}</>;
}
