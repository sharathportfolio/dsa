import type {Metadata} from 'next';
import './globals.css';
import 'katex/dist/katex.min.css';
import AppShell from '@/components/layout/AppShell';
import {index} from '@/lib/content';
export const metadata:Metadata={title:{default:'Recall — DSA Handbook',template:'%s | Recall'},description:'A personal reference handbook for data structures, algorithms and coding interviews.',manifest:'/manifest.webmanifest',icons:{icon:'/icon.svg'},...(process.env.NEXT_PUBLIC_SITE_URL?{metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL)}:{})};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><AppShell entries={index()}>{children}</AppShell></body></html>}
