'use client';
import {useState, type FormEvent} from 'react';
import {ArrowRight, Mail} from 'lucide-react';

export function Newsletter(){
  const [status,setStatus]=useState<'idle'|'loading'|'success'|'error'>('idle');
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); const form=e.currentTarget; setStatus('loading');
    try {const res=await fetch('/api/subscribe',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))}); if(!res.ok) throw Error(); setStatus('success');form.reset()} catch {setStatus('error')}
  }
  return <section className="newsletter wrap"><div><h2>Stay Connected</h2></div><p>Thoughts on business, innovation, community, and human potential — delivered to your inbox.</p>
    <form onSubmit={submit}><div className="newsletter-input"><Mail size={19}/><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" name="email" placeholder="Enter your email" required/></div><button className="gold-button" disabled={status==='loading'}>{status==='loading'?'Saving…':'Subscribe'} <ArrowRight size={17}/></button>
    {status==='success'&&<span className="form-note" role="status">Your subscription has been recorded.</span>}{status==='error'&&<span className="form-note" role="alert">Could not save your subscription. Please try again.</span>}</form>
  </section>
}
export function ContactForm(){
  const [status,setStatus]=useState<'idle'|'loading'|'success'|'error'>('idle');
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();const form=e.currentTarget;setStatus('loading');
    try {const res=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.fromEntries(new FormData(form)))});if(!res.ok) throw Error();setStatus('success');form.reset()} catch {setStatus('error')}
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="form-grid"><label>Full name<input name="name" required maxLength={120} placeholder="Your name"/></label><label>Email address<input name="email" type="email" required maxLength={254} placeholder="you@example.com"/></label></div>
    <label>Subject<select name="subject" required defaultValue=""><option value="" disabled>Select a topic</option>{['Business & partnerships','Social impact','Speaking & media','General inquiry'].map(s=><option key={s}>{s}</option>)}</select></label>
    <label>Message<textarea name="message" rows={6} required maxLength={5000} placeholder="Tell Ryan a little about your inquiry…"/></label>
    <button className="gold-button" disabled={status==='loading'}>{status==='loading'?'Sending…':'Send Message'} <ArrowRight size={17}/></button>
    {status==='success'&&<p role="status">Your message has been recorded. Thank you for reaching out.</p>}
    {status==='error'&&<p role="alert">Your message could not be saved. Please try again.</p>}
  </form>
}
