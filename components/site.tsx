import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight, BriefcaseBusiness, Lightbulb, UsersRound, Sprout, ArrowUpRight, Layers3, ChartNoAxesColumnIncreasing, HeartHandshake, Shield} from 'lucide-react';
import {articles,ventures,topics,hospitalUrl} from '@/lib/content';

export const pillars=[
  {title:'Entrepreneurship',text:'Building and scaling businesses across technology and commerce.',icon:BriefcaseBusiness},
  {title:'Innovation',text:'Exploring technology, culture, and ideas that create impact.',icon:Lightbulb},
  {title:'Social Impact',text:'Advancing opportunity and wellbeing for young people.',icon:UsersRound},
  {title:'Human Potential',text:'Creating pathways for people to thrive in any circumstance.',icon:Sprout},
];
export function PillarStrip(){return <section className="pillar-strip"><div className="wrap pillars">{pillars.map(({title,text,icon:Icon})=><div className="pillar" key={title}><Icon strokeWidth={1.6}/><div><h3>{title}</h3><p>{text}</p></div></div>)}</div></section>}
export function TextLink({href,children}:{href:string;children:React.ReactNode}){return <Link className="text-link" href={href}>{children} <ArrowRight size={18}/></Link>}
export function Eyebrow({children}:{children:React.ReactNode}){return <p className="eyebrow">{children}</p>}
export function SectionHeading({label,title,description,link,linkText}:{label:string;title:string;description?:string;link?:string;linkText?:string}){
  return <div className="section-heading"><div><Eyebrow>{label}</Eyebrow><h2>{title}</h2></div>{description&&<p className="section-description">{description}</p>}{link&&<TextLink href={link}>{linkText||'Explore more'}</TextLink>}</div>
}
export function StoryBlock({about=false}:{about?:boolean}){return <section className="story-block wrap">
  <Link href={about?hospitalUrl:"/about#my-story"} className="story-image" aria-label={about?"Read the NYC Health + Hospitals feature":"Read Ryan’s story"}><Image src="/images/story.jpg" alt="Ryan Rucker smiling in New York City" fill sizes="(max-width: 760px) 100vw, 42vw"/><span className="image-arrow"><ArrowUpRight size={22}/></span></Link>
  <div><Eyebrow>My Story</Eyebrow><h2>From Adversity to Opportunity</h2><p>My perspective is informed as much by adversity as it is by achievement. From experiencing homelessness and mental health challenges to building businesses and community initiatives, my journey has shaped a deep commitment to expanding opportunity for others.</p><TextLink href={about?hospitalUrl:"/about#my-story"}>{about?"Read the NYC Health + Hospitals feature":"Read My Story"}</TextLink></div>
</section>}
const cardIcons=[Layers3,HeartHandshake,ChartNoAxesColumnIncreasing];
export function FeatureCard({title,description,image,href,index=0}:{title:string;description:string;image:string;href:string;index?:number}){
  const Icon=cardIcons[index%3];
  return <Link href={href} className="feature-card"><Image src={image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw"/><div className="feature-content"><Icon size={30} strokeWidth={1.5}/><div><h3>{title}</h3><p>{description}</p></div><span className="round-arrow"><ArrowRight size={18}/></span></div></Link>
}
export function VentureCards(){return <div className="card-grid">{ventures.map((v,i)=><FeatureCard key={v.name} title={v.name} {...v} index={i} href={'/ventures#venture-'+i}/>)}</div>}
export function ArticleCards({topic="All topics"}:{topic?:string}){return <div className="card-grid">{articles.filter(a=>topic==="All topics"||a.category===topic).map(a=><Link className="article-card" href={'/insights/'+a.slug} key={a.slug}><div className="article-image"><Image src={a.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw"/></div><div className="article-content"><Eyebrow>{a.category}</Eyebrow><h3>{a.title}</h3><p>{a.intro}</p><span className="text-link">Read perspective <ArrowRight size={17}/></span></div></Link>)}</div>}
export function ImpactBanner(){return <section className="impact-banner"><div className="impact-photo"><Image src="/images/community-initiative.jpg" alt="" fill sizes="(max-width: 760px) 100vw, 35vw"/></div><div className="impact-copy"><Eyebrow>Social Impact</Eyebrow><h2>YoungAndBlack.org</h2><p>Advancing opportunity for young Black people through innovation, culture, and storytelling.</p><TextLink href="/social-impact">Explore the Initiative</TextLink></div><div className="impact-topics">{topics.map(t=><span key={t.name}><Sprout size={19}/>{t.name}</span>)}</div></section>}
export function Education(){return <section className="education wrap"><SectionHeading label="Background" title="A Multidisciplinary Journey" description="A foundation in leadership, technology, and business shaped by academic and professional experience."/><div className="credentials">
  {[['Morehouse College','Graduate · Class of 2014'],['Harvard Business School','Summer Venture in Management Program'],['Google','Former professional'],['Deloitte','Former professional']].map(([name,detail])=><div key={name}><strong className={'credential-mark mark-'+name.split(' ')[0].toLowerCase()}>{name==='Morehouse College'&&<b className="morehouse-mark">M</b>}{name==='Harvard Business School'&&<Shield size={24}/ >}{name==='Google'?<span className="google-mark">{['G','o','o','g','l','e'].map((c,i)=><i key={i} style={{color:['#4285f4','#ea4335','#fbbc05','#4285f4','#34a853','#ea4335'][i]}}>{c}</i>)}</span>:name==='Deloitte'?<>Deloitte<em>.</em></>:name}</strong><span>{detail}</span></div>)}
</div></section>}
export function PressMention(){return <section className="press-mention wrap"><div><Eyebrow>In the Media</Eyebrow><h2>Featured & Recognized</h2><p>Explore coverage of Ryan’s work and personal journey.</p></div><a href={hospitalUrl} target="_blank" rel="noreferrer" className="press-source">NYC Health + Hospitals <ArrowUpRight size={17}/></a><TextLink href="/media">View Media & Press</TextLink></section>}
export function PageIntro({label,title,description,image}:{label:string;title:string;description:string;image?:string}){
  return <section className={'page-intro '+(image?'with-image':'')}><div className="wrap intro-inner"><div><Eyebrow>{label}</Eyebrow><h1>{title}</h1><p>{description}</p></div>{image&&<div className="intro-image"><Image src={image} alt="" fill sizes="(max-width: 760px) 100vw, 45vw"/></div>}</div></section>
}

export function HomeWorkCards(){return <div className="card-grid">
  <FeatureCard title="Business Ventures" description="Technology, digital commerce, consumer goods, and distribution." image="/images/architecture.jpg" href="/ventures" index={0}/>
  <FeatureCard title="YoungAndBlack.org" description="A philanthropic initiative focused on youth, mental health, and opportunity." image="/images/community-initiative.jpg" href="/social-impact" index={1}/>
  <FeatureCard title="Ryan Rucker Capital" description="Investing in people, companies, and ideas with long-term impact." image="/images/city.jpg" href="/ventures#venture-0" index={2}/>
</div>}
