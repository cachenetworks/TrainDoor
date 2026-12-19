import {readFile,writeFile} from 'node:fs/promises';
import {Readable} from 'node:stream';
import {createInterface} from 'node:readline';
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
// Append English Wiktionary headwords and attested inflections after v0.3.
const url='https://kaikki.org/dictionary/English/kaikki.org-dictionary-English.jsonl';
const response=await fetch(url);if(!response.ok)throw Error('Wiktionary download failed: '+response.status);
const extra=new Set();
const add=value=>{if(typeof value!=='string')return;const word=value.normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").trim();if(/^\p{L}[\p{L}\p{M}]*(?:[-' ]\p{L}[\p{L}\p{M}]*)*$/u.test(word)&&!known.has(word))extra.add(word);};
for await(const line of createInterface({input:Readable.fromWeb(response.body),crlfDelay:Infinity})){
 if(!line.trim())continue;const entry=JSON.parse(line);if(entry.lang_code!=='en')continue;
 add(entry.word);for(const form of entry.forms||[]){if(!(form.tags||[]).some(t=>['table-tags','inflection-template','romanization'].includes(t)))add(form.form);}
}
if(extra.size<10000)throw Error('Unexpectedly small Wiktionary expansion');
for(const word of [...extra].sort()){let code;do{code=(++n).toString(2).slice(1).replace(/0/g,'T').replace(/1/g,'D')}while(used.has(code));used.add(code);known.add(word);(d.categories['Wiktionary expansion']??=Object.create(null))[word]=code;}
console.log('Wiktionary additions:',extra.size);
d.version='0.4.0';const t=createTranslator(d);if(t.forward.size!==known.size||t.reverse.size!==known.size)throw Error('Validation failed');
await writeFile(process.argv[2]||'dictionary.json',JSON.stringify(d));console.log('Validated entries:',known.size);
