// check every span-like field of an author.json is a substring of its turn text (current message spans only); node spans.js author.json
const A=JSON.parse(require('fs').readFileSync(process.argv[2],'utf8'));const bad=[];
const SP=/(^|_)span$|^span$/;
A.turns.forEach((t,i)=>{const walk=(o,p)=>{if(Array.isArray(o))return o.forEach((x,j)=>walk(x,p+'['+j+']'));if(o&&typeof o==='object'){for(const k in o){if(typeof o[k]==='string'&&(SP.test(k)||k==='old_span'||k==='statement_span')&&o[k]&&!(k==='old_span')){if(t.t.indexOf(o[k])<0)bad.push('t#'+(i+1)+' '+p+'.'+k+': '+o[k]);}else walk(o[k],p+'.'+k);}}};
 walk(t.fields,'');});
console.log(A.turns.length+' turns; bad spans '+bad.length);bad.forEach(x=>console.log(' - '+x));
