import { readFile } from "node:fs/promises";
import { createTranslator } from "./translator.mjs";
const dict=JSON.parse(await readFile(new URL("./dictionary.json", import.meta.url),"utf8"));
const {encode,decode}=createTranslator(dict);
const [mode,...args]=process.argv.slice(2);
const short=args[0]==="--short";
if(short)args.shift();
if(!["encode","decode"].includes(mode)||!args.length){console.error('Usage: node cli.mjs encode [--short] "hello" | decode "Train / Door"');process.exitCode=1;}
else {const result=mode==="encode"?encode(args.join(" "),short):decode(args.join(" "));console.log(result.text);if(result.unknown.length){console.error("Unknown entries: "+result.unknown.join(", "));process.exitCode=2;}}
