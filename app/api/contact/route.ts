import {NextResponse} from 'next/server';
import {recordSubmission,validEmail} from '@/lib/submissions';
export const runtime='nodejs';
const subjects=['Business & partnerships','Social impact','Speaking & media','General inquiry'];
export async function POST(request:Request){
  try{
    const b=await request.json();
    if(!b || typeof b.name!=='string' || !b.name.trim() || b.name.length>120 || !validEmail(b.email) || !subjects.includes(b.subject) || typeof b.message!=='string' || !b.message.trim() || b.message.length>5000) return NextResponse.json({error:'Invalid fields'},{status:400});
    await recordSubmission('contact',{name:b.name.trim(),email:b.email.trim(),subject:b.subject,message:b.message.trim()});
    return NextResponse.json({ok:true});
  }catch{return NextResponse.json({error:'Unable to save'},{status:500})}
}
