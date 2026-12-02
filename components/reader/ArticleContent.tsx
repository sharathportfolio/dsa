import Link from 'next/link';
import {MDXRemote} from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeSlug from 'rehype-slug';
import rehypeSections from '@/lib/rehype-sections';
import {allArticles,type Article} from '@/lib/content';
import {ArticleView} from './ArticleView';
import {CodeBlock} from '@/components/code/CodeBlock';
import {Solutions} from '@/components/code/Solutions';
export function ArticleContent({a}:{a:Article}){return <ArticleView summary={a.summary} raw={a.raw} original={a.original} fileName={a.slug} variants={a.variants}><div className="prose">{a.format==='txt'?<pre className="plain">{a.body}</pre>:<MDXRemote source={a.body} options={{mdxOptions:{format:a.format==='md'?'md':'mdx',remarkPlugins:[remarkGfm,remarkMath],rehypePlugins:[rehypeSlug,rehypeKatex,rehypeSections]}}} components={{pre:CodeBlock,Solutions:()=> <Solutions variants={a.variants}/>}}/>}{a.variants.length>0&&!a.body.includes('<Solutions')&&<><h2 id="implementation">Implementation</h2><Solutions variants={a.variants}/></>}{a.related.length>0&&<><h2 id="related">Related concepts</h2><ul>{a.related.map(h=>{let n=allArticles().find(x=>x.href===h);return <li key={h}><Link href={h}>{n?.title||h}</Link></li>})}</ul></>}</div></ArticleView>}
