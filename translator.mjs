export const spoken = code => [...code].map(c => c === "T" ? "Train" : "Door").join(" ");
export const normalize = text => text.toLowerCase().replace(/[’‘]/g,"'").trim().normalize("NFC");
export function createTranslator(dictionary) {
  const forward = new Map(), reverse = new Map();
  for (const category of Object.values(dictionary.categories)) {
    for (const [english, code] of Object.entries(category)) {
      if (!/^[TD]+$/.test(code) || forward.has(english) || reverse.has(code) || normalize(english) !== english) throw new Error("Invalid or duplicate entry: " + english);
      forward.set(english, code); reverse.set(code, english);
    }
  }
  const maxWords = [...forward.keys()].reduce((m,k)=>Math.max(m,k.split(" ").length),1);
  function encode(text, short = false) {
    const chunks = normalize(text).match(/[\p{L}\p{M}0-9]+(?:[-'][\p{L}\p{M}0-9]+)*|[.!?]+|[^\s\p{L}\p{M}0-9.!?,;:]+/gu) || [];
    const output = [], unknown = [];
    for (let i=0; i<chunks.length;) {
      if (/^[.!?]+$/.test(chunks[i])) { output.push("//"); i++; continue; }
      let hit = false;
      for (let n=Math.min(maxWords,chunks.length-i); n>=1; n--) {
        const phrase=chunks.slice(i,i+n).join(" ");
        if (forward.has(phrase)) { const code=forward.get(phrase); output.push(short?code:spoken(code)); i+=n; hit=true; break; }
      }
      if (!hit) { unknown.push(chunks[i]); output.push("[unknown: "+chunks[i]+"]"); i++; }
    }
    return {text: output.join(" / ").replace(/ \/ \/\/ \/ /g," // ").replace(/ \/ \/\/$/,""),unknown};
  }
  function decode(text) {
    const unknown = [], out = [];
    const sentences = text.trim().split(/\s*\/\/\s*/);
    for (const sentence of sentences) {
      const words=[];
      for (const chunk of sentence.split(/\s*\/\s*/)) {
        const token = chunk.trim().replace(/[.!?]+$/,"").trim();
        if (!token) continue;
        const compact = /^[td]+$/i.test(token) ? token.toUpperCase() : /^(train|door)(\s+(train|door))*$/i.test(token) ? token.toLowerCase().split(/\s+/).map(t=>t==="train"?"T":"D").join("") : "";
        if (reverse.has(compact)) words.push(reverse.get(compact));
        else { unknown.push(token); words.push("[unknown: "+token+"]"); }
      }
      if(words.length)out.push(words.join(" "));
    }
    return {text:out.join(". "),unknown};
  }
  return {encode,decode,forward,reverse};
}
