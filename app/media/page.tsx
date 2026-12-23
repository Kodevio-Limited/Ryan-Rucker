import {ArrowUpRight} from 'lucide-react';
import {PageIntro,SectionHeading,TextLink,Eyebrow} from '@/components/site';
import {hospitalUrl} from '@/lib/content';
export const metadata={title:'Media & Press'};
export default function Media(){return <>
  <PageIntro label="Media & Press" title="In the Media" description="Coverage and resources exploring Ryan’s entrepreneurial work, personal journey, and commitment to opportunity." image="/images/story.jpg"/>
  <section className="wrap content-section"><SectionHeading label="Coverage" title="Key Conversations & Recognition"/>
    <div className="detail-list"><article><Eyebrow>NYC Health + Hospitals · 2026</Eyebrow><h2>Housing for Health</h2><p>Ryan’s experience of finding housing and care is included in the health system’s announcement.</p><a className="text-link" href={hospitalUrl} target="_blank" rel="noreferrer">Read the announcement <ArrowUpRight size={17}/></a></article>
    <article><Eyebrow>Black Enterprise · 2015</Eyebrow><h2>Entrepreneurship in Technology</h2><p>Black Enterprise profiled Ryan’s ambitions in the technology industry. The original article link has not been provided.</p></article></div>
  </section>
  <div className="wrap bottom-cta"><h2>Media Inquiries</h2><TextLink href="/contact">Contact Ryan</TextLink></div>
</>}
