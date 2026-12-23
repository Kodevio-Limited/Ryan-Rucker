import {PageIntro,Eyebrow,TextLink} from '@/components/site';
import {ContactForm} from '@/components/forms';
import {BriefcaseBusiness,HeartHandshake,Mic,MapPin} from 'lucide-react';
export const metadata={title:'Contact'};
export default function Contact(){return <>
  <PageIntro label="Contact" title="Let’s Connect" description="For business partnerships, social impact collaborations, speaking, or media inquiries, start a conversation here." image="/images/story.jpg"/>
  <section className="wrap contact-layout content-section"><aside><Eyebrow>Get in Touch</Eyebrow><h2>Contact Information</h2><p>Choose the topic that best describes your inquiry and share a few details.</p>
    <div className="contact-topics">{[[BriefcaseBusiness,'Business & Partnerships'],[HeartHandshake,'Social Impact'],[Mic,'Speaking & Media'],[MapPin,'New York City']].map(([Icon,label])=>{const I=Icon as typeof MapPin;return <div key={String(label)}><I size={21}/>{String(label)}</div>})}</div>
    <TextLink href="/media">Media & Press</TextLink>
  </aside><div><Eyebrow>Send a Message</Eyebrow><h2>Tell Me About Your Inquiry</h2><ContactForm/></div></section>
</>}
