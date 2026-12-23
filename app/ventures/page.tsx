import {PageIntro,SectionHeading,VentureCards,TextLink,Eyebrow} from '@/components/site';
import {ventures} from '@/lib/content';
export const metadata={title:'Ventures'};
export default function Ventures(){return <>
  <PageIntro label="Ventures & Impact" title="Building Businesses that Create Opportunity" description="Explore Ryan’s work across investment, digital commerce, distribution, and technology." image="/images/architecture.jpg"/>
  <section className="wrap content-section"><SectionHeading label="Portfolio" title="Companies & Initiatives"/><VentureCards/></section>
  <section className="wrap detail-list">{ventures.map((v,i)=><article id={'venture-'+i} key={v.name}><Eyebrow>{v.category}</Eyebrow><h2>{v.name}</h2><p>{v.detail}</p></article>)}</section>
  <div className="wrap bottom-cta"><h2>Let’s Build Together</h2><TextLink href="/contact">Discuss a Partnership</TextLink></div>
</>}
