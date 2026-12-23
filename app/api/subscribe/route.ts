import {NextResponse} from 'next/server';
import {recordSubmission,validEmail} from '@/lib/submissions';
export const runtime='nodejs';
export async function POST(request:Request){
  try{
    const body=await request.json();
    if(!validEmail(body?.email)) return NextResponse.json({error:'Invalid email'},{status:400});
    await recordSubmission('subscribe',{email:body.email.trim()});
    return NextResponse.json({ok:true});
  }catch{return NextResponse.json({error:'Unable to save'},{status:500})}
}
