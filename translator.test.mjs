import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {createTranslator,spoken} from "./translator.mjs";
const t=createTranslator(JSON.parse(readFileSync(new URL("./dictionary.json",import.meta.url),"utf8")));
test("unique, valid codes and all entries round-trip",()=>{
  assert.equal(t.forward.size,1787);assert.equal(t.reverse.size,t.forward.size);
  for(const [english,code] of t.forward){assert.equal(t.decode(code).text,english);assert.equal(t.decode(spoken(code)).text,english);assert.equal(t.encode(english,true).text,code);}
});
test("phrases and pauses",()=>{
  assert.equal(t.encode("I love you",true).text,"TTD");
  assert.equal(t.decode("T / D").text,"hello goodbye");
  assert.equal(t.decode("Train Train").text,"yes");
  assert.equal(t.decode(t.encode("I want food. Thank you!").text).text,"i want food. thank you");
});
test("unknowns reported",()=>{assert.deepEqual(t.encode("zzzzzz").unknown,["zzzzzz"]);assert.deepEqual(t.decode("train banana").unknown,["train banana"]);});
