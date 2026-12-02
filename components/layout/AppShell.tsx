'use client';
import type {CSSProperties,ReactNode} from 'react';
import {motion} from 'framer-motion';
import type {Entry} from '@/lib/content';
import {useShellController} from '@/hooks/useShellController';
import {Header} from './Header';
import {Sidebar} from '@/components/navigation/Sidebar';
import {SidebarResize} from '@/components/navigation/SidebarResize';
import {TableOfContents} from '@/components/navigation/TableOfContents';
import {BackToTop} from './BackToTop';
import {KeyboardShortcuts} from './KeyboardShortcuts';
import {SearchDialog} from '@/components/search/SearchDialog';
export default function AppShell({entries,children}:{entries:Entry[];children:ReactNode}){
 const controller=useShellController(entries);
 const {closed,focus,mobile,width,font,main,path,reduced}=controller;
 return <div className={`shell ${closed?'sidebar-closed':''} ${focus?'focus-mode':''} ${mobile?'mobile-open':''}`} style={{'--sidebar-width':`${width}px`,'--reading-size':`${font}px`} as CSSProperties}>
 <a className="skip" href="#main-content">Skip to content</a>
 <Header {...controller}/>
 <div className="workspace">
 <Sidebar {...controller}/>
 <SidebarResize {...controller}/>
 <main ref={main} id="main-content" tabIndex={-1} className="main"><motion.div className="reading" key={path} initial={reduced?false:{opacity:0,y:4}} animate={{opacity:1,y:0}} transition={{duration:reduced?0:0.17}}>{children}</motion.div></main>
 <TableOfContents {...controller}/>
 <BackToTop {...controller}/>
 </div>
 <SearchDialog {...controller}/>
 <KeyboardShortcuts {...controller}/>
 </div>
}
