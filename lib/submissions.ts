import {appendFile, mkdir} from 'node:fs/promises';
import path from 'node:path';
export async function recordSubmission(kind:'contact'|'subscribe', data:Record<string,string>){
  const dir=process.env.SUBMISSIONS_DIR || path.join(process.cwd(),'.data');
  await mkdir(dir,{recursive:true,mode:0o700});
  await appendFile(path.join(dir,kind+'.jsonl'),JSON.stringify({...data,createdAt:new Date().toISOString()})+'\n',{mode:0o600});
}
export function validEmail(value:unknown):value is string {
  return typeof value==='string' && value.length<=254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}
