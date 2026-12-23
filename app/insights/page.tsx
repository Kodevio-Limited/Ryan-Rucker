import {PageIntro,SectionHeading} from '@/components/site';
import {InsightFilter} from '@/components/insight-filter';
import {Newsletter} from '@/components/forms';
export const metadata={title:'Ideas & Insights'};
export default async function Insights({searchParams}:{searchParams:Promise<{topic?:string|string[]}>}){
  const {topic}=await searchParams;
  return <>
  <PageIntro label="Ideas & Insights" title="Thoughts on Innovation, Opportunity, and Impact" description="Explore perspectives on entrepreneurship, technology, community, and the conditions that help people thrive." image="/images/city.jpg"/>
  <section className="wrap content-section"><SectionHeading label="Editorial" title="Explore the Perspectives" description="Browse by topic to find a starting point for further reading."/><InsightFilter selected={typeof topic==='string'?topic:undefined}/></section><Newsletter/>
</>}
