'use client';
import type {ReactNode,ComponentProps} from 'react';
import {Code} from './Code';
export function CodeBlock(props:ComponentProps<'pre'>){const child=props.children as {props?:{className?:string;children?:ReactNode}};if(child?.props&&typeof child.props.children==='string'){let l=child.props.className?.replace('language-','')||'text';l=({js:'javascript',ts:'typescript',py:'python'} as Record<string,string>)[l]||l;return <Code code={child.props.children} language={l}/>;}return <pre {...props}/>}
