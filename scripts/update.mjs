// Node 22+, sin dependencias. Extrae los indicadores publicados en el sitio oficial.
import fs from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
const file=new URL('../data.json',import.meta.url);
export function parseOfficial(html){
  const plain=html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi,' ').replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;|&#160;|&#xA0;/gi,' ').replace(/&amp;/gi,'&').replace(/\s+/g,' ');
  function extract(label){const re=new RegExp(label+'\\s*:\\s*\\$?\\s*([0-9][0-9.,]*)[\\s\\S]{0,400}?Fecha\\s*:\\s*(\\d{4}-\\d{2}-\\d{2})','i');const m=plain.match(re);if(!m)throw Error('No se encontró '+label);return {raw:m[1],date:m[2]};}
  const p=extract('Precio interno de referencia');const ny=extract('Bolsa de NY');const fx=extract('Tasa de cambio');
  const val=s=>Number(s.replace(/\./g,'').replace(',','.'));
  const result={date:p.date,price:val(p.raw)};
  if(ny.date===p.date)result.ny=val(ny.raw);
  if(fx.date===p.date)result.fx=val(fx.raw);
  if(!(result.price>=100000&&result.price<=20000000)||!Number.isFinite(Date.parse(result.date))||new Date(result.date).toISOString().slice(0,10)!==result.date||result.date>new Date().toISOString().slice(0,10))throw Error('Precio o fecha fuera de rango');
  if(result.ny!==undefined&&!(result.ny>=10&&result.ny<=1000))throw Error('Bolsa fuera de rango');
  if(result.fx!==undefined&&!(result.fx>=100&&result.fx<=20000))throw Error('Dólar fuera de rango');
  return result;
}
async function main(){const data=JSON.parse(await fs.readFile(file,'utf8'));const res=await fetch(data.source,{headers:{'User-Agent':'RadarCafetero/1.0 (consulta de datos públicos)','Accept':'text/html'},signal:AbortSignal.timeout(25000)});if(!res.ok)throw Error(`FNC HTTP ${res.status}`);const row=parseOfficial(await res.text());const last=data.history.at(-1);if(row.date<last.date)throw Error('La fuente devolvió una fecha anterior; se conserva el histórico');const byDate=new Map(data.history.map(r=>[r.date,r]));byDate.set(row.date,{...byDate.get(row.date),...row});data.history=[...byDate.values()].sort((a,b)=>a.date.localeCompare(b.date)).slice(-1000);data.checkedAt=new Date().toISOString();await fs.writeFile(file,JSON.stringify(data,null,2)+'\n');await fs.writeFile(new URL('../seed.js',import.meta.url),'window.INITIAL_MARKET = '+JSON.stringify(data,null,2)+';\n');console.log('Fuente FNC:',row);}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)main().catch(e=>{console.error(e);process.exitCode=1});
