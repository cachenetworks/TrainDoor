import {readFile,writeFile} from 'node:fs/promises';
import {createTranslator} from './translator.mjs';
const d=JSON.parse(await readFile('dictionary.json','utf8'));
const sources=[
'https://raw.githubusercontent.com/dwyl/english-words/master/words_alpha.txt',
'https://raw.githubusercontent.com/nlile/dictionary-word-list/master/largest_possible_aspell_wordlist.txt'
];
const known=new Set(Object.values(d.categories).flatMap(Object.keys));
const used=new Set(Object.values(d.categories).flatMap(Object.values));
let n=1;
for(let i=0;i<sources.length;i++){
 const response=await fetch(sources[i]);if(!response.ok)throw Error('Source download failed: '+response.status);
 const words=[...new Set((await response.text()).split(/\r?\n/).map(x=>x.trim().toLowerCase().replace(/[’‘]/g,"'")).filter(x=>/^[a-z]+(?:'[a-z]+)*$/.test(x)))].sort();
 if(words.length<300000)throw Error('Incomplete source');
 for(const word of words){if(known.has(word))continue;let code;do{code=(++n).toString(2).slice(1).replace(/0/g,'T').replace(/1/g,'D')}while(used.has(code));used.add(code);known.add(word);const category='Extended '+word[0].toUpperCase();(d.categories[category]??=Object.create(null))[word]=code;}
}
d.version='0.3.0';const t=createTranslator(d);if(t.forward.size!==known.size||t.reverse.size!==known.size)throw Error('Validation failed');
await writeFile(process.argv[2]||'dictionary.json',JSON.stringify(d));console.log('Validated entries:',known.size);
