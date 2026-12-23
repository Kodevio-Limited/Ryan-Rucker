import Image from 'next/image';
import {PageIntro,SectionHeading,Eyebrow,TextLink} from '@/components/site';
import {topics,affiliations} from '@/lib/content';
export const metadata={title:'Social Impact'};
export default function SocialImpact(){return <>
  <PageIntro label="Social Impact" title="People. Opportunity. Lasting Change." description="YoungAndBlack.org is a philanthropic initiative working to improve the quality of life for young Black people through innovation, culture, and storytelling." image="/images/community-initiative.jpg"/>
  <section className="wrap content-section"><SectionHeading label="YoungAndBlack.org" title="Unlocking Opportunity for the Next Generation" description="The initiative centers on youth homelessness, mental health, and digital and media literacy, with a broader commitment to economic mobility."/><a className="text-link" href="https://youngandblack.org" target="_blank" rel="noreferrer">Visit YoungAndBlack.org ↗</a></section>
  <section className="wrap content-section"><SectionHeading label="Our Focus" title="Where We’re Making an Impact"/><div className="card-grid">{topics.map(t=><article key={t.name} className="article-card"><div className="article-image"><Image src={t.image} alt="" fill sizes="(max-width: 760px) 100vw, 33vw"/></div><div className="article-content"><Eyebrow>Focus Area</Eyebrow><h3>{t.name}</h3><p>{t.description}</p></div></article>)}</div></section>
  <section className="wrap content-section"><SectionHeading label="Community" title="A Broader Commitment"/><div className="credentials">{affiliations.map(([n,u])=><a href={u} key={n} target="_blank" rel="noreferrer"><strong>{n} ↗</strong></a>)}</div></section>
  <div className="wrap bottom-cta"><h2>Get Involved</h2><TextLink href="/contact">Start a Conversation</TextLink></div>
</>}
