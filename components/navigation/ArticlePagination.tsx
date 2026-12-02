import Link from 'next/link';
import type {Article} from '@/lib/content';
export function ArticlePagination({a,list}:{a:Article;list:Article[]}){const i=list.findIndex(x=>x.slug===a.slug);return <nav className="pager">{i>0?<Link className="button" href={list[i-1].href}>← {list[i-1].title}</Link>:<span/>}{i<list.length-1&&<Link className="button" href={list[i+1].href}>{list[i+1].title} →</Link>}</nav>}
