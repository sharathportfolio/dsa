import hljs from 'highlight.js/lib/core';import javascript from 'highlight.js/lib/languages/javascript';import typescript from 'highlight.js/lib/languages/typescript';import python from 'highlight.js/lib/languages/python';import json from 'highlight.js/lib/languages/json';
hljs.registerLanguage('javascript',javascript);hljs.registerLanguage('typescript',typescript);hljs.registerLanguage('python',python);hljs.registerLanguage('json',json);
export default hljs;
