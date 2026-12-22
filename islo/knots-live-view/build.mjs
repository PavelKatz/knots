// Takes the conflict data from the newest knots-map of the studio line and puts it into the visualisation.
import fs from 'fs';import vm from 'vm';const [tpl,map,out]=process.argv.slice(2);let h=fs.readFileSync(tpl,'utf8'),note='built-in data';
const grab=t=>{const i=t.indexOf('globalThis.KNOTS_DATA = {'),j=t.indexOf('\n};',i);return i<0||j<0?null:[i,j+3,t.slice(i,j+3)]};
try{const m=grab(fs.readFileSync(map,'utf8')),c=vm.createContext({});vm.runInContext(m[2],c,{timeout:1000});const d=c.KNOTS_DATA,ids=new Set(d.nodes.map(n=>n.id));
if(!ids.has('y1948')||d.nodes.filter(n=>n.kind==='knot').some(n=>!n.bridge||!n.a||!n.b)||d.edges.some(e=>!ids.has(e[0])||!ids.has(e[1])))throw new Error('data check failed');
const t=grab(h);h=h.slice(0,t[0])+m[2]+h.slice(t[1]);note=`${d.nodes.length} nodes, ${d.edges.length} links from the studio line`}catch(e){note+=` (${e.message})`}
fs.writeFileSync(out,h);console.log('conflict map:',note);
