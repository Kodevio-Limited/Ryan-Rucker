import {PageIntro,StoryBlock,Education,SectionHeading,TextLink} from '@/components/site';
import {hospitalUrl,affiliations} from '@/lib/content';
export const metadata={title:'About'};
export default function About(){return <>
  <PageIntro label="About Ryan" title="A Journey of Resilience, Innovation, and Impact" description="A New York City-based entrepreneur and advocate working to expand economic opportunity and human potential." image="/images/portrait.jpg"/>
  <div id="my-story"><StoryBlock about/></div>
  <section className="prose-section wrap"><SectionHeading label="My Journey" title="From Challenge to Opportunity"/>
    <div className="prose"><p>Ryan Rucker’s work brings together technology, business, culture, and community development. A 2014 graduate of Morehouse College and a participant in Harvard Business School’s Summer Venture in Management Program, he also gained professional experience at Google and Deloitte.</p>
    <p>His entrepreneurial ambitions received national recognition in Black Enterprise in 2015. He went on to develop Charmer Technologies, also known as Outside, with a focus on how people discover and support their local communities.</p>
    <p>Today his initiatives include Ryan Rucker Capital, RKR Management Operations, and YoungAndBlack.org. His experience with homelessness and mental health challenges informs his commitment to dignity and access to opportunity.</p>
    <a className="text-link" href={hospitalUrl} target="_blank" rel="noreferrer">Read the NYC Health + Hospitals feature ↗</a></div>
  </section>
  <Education/>
  <section className="wrap content-section"><SectionHeading label="Community" title="Civic Engagement & Affiliation" description="Ryan is a proud Morehouse Man and resident of Upper Manhattan, committed to social justice and community development."/><div className="credentials">{affiliations.map(([name,url])=><a key={name} href={url} target="_blank" rel="noreferrer"><strong>{name} ↗</strong></a>)}</div></section>
  <div className="wrap bottom-cta"><h2>Let’s Connect</h2><TextLink href="/contact">Get in Touch</TextLink></div>
</>}
