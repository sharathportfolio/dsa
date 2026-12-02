import type {MetadataRoute} from 'next';import {allArticles} from '@/lib/content';import {groups} from '@/lib/shared.mjs';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{const base=process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/,'');if(!base)return [];return [{url:base+'/'},...groups.map(([id])=>({url:base+'/'+id+'/'})),...allArticles().map(a=>({url:base+a.href,...(a.updated?{lastModified:a.updated}:{})}))]}
