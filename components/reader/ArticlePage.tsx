import type {Article} from '@/lib/content';
import {ArticleHeader} from './ArticleHeader';
import {ArticleContent} from './ArticleContent';
import {ArticlePagination} from '@/components/navigation/ArticlePagination';
export function ArticlePage({a,g,list}:{a:Article;g:[string,string,string,string];list:Article[]}){
 return <>
 <ArticleHeader a={a} g={g}/>
 <ArticleContent a={a}/>
 <ArticlePagination a={a} list={list}/>
 </>;
}
