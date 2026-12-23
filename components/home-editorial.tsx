import Link from 'next/link';
import Image from 'next/image';
import {ArrowRight,ArrowUpRight,BookOpen,Compass,Lightbulb,HeartHandshake,ShoppingBag,Sprout} from 'lucide-react';
import {articles,hospitalUrl} from '@/lib/content';
import {Eyebrow,SectionHeading,TextLink} from '@/components/site';

export function HomeEditorial(){
  const featured=articles[0];
  const topics=[...new Set(articles.map(a=>a.category))];
  const icons=[Compass,Lightbulb,HeartHandshake,ShoppingBag,Sprout,BookOpen];
  return <section className="wrap editorial-home">
    <SectionHeading label="Ideas & Insights" title="Explore the Ideas" description="Perspectives on building businesses, strengthening communities, and expanding human potential." link="/insights" linkText="All Perspectives"/>
    <Link className="featured-perspective" href={'/insights/'+featured.slug}>
      <div className="featured-image"><Image src={featured.image} alt="" fill sizes="(max-width: 760px) 100vw, 55vw"/></div>
      <div className="featured-copy"><Eyebrow>Featured Perspective · {featured.category}</Eyebrow><h3>{featured.title}</h3><p>{featured.intro}</p><span className="text-link">Read the Perspective <ArrowRight size={18}/></span></div>
    </Link>
    <div className="browse-topics"><div><Eyebrow>Find a Starting Point</Eyebrow><h3>Browse by Topic</h3></div>
      <div className="topic-links">{topics.map((t,i)=>{const Icon=icons[i%icons.length];return <Link href={'/insights?topic='+encodeURIComponent(t)} key={t}><Icon size={18}/>{t}<span>{articles.filter(a=>a.category===t).length}</span></Link>})}</div>
    </div>
    <div className="more-perspectives"><SectionHeading label="From the Journal" title="More Perspectives" link="/insights" linkText="View All Articles"/>
      <div className="perspective-list">{articles.slice(1,4).map(a=><Link key={a.slug} href={'/insights/'+a.slug} className="perspective-row">
        <div className="row-image"><Image src={a.image} alt="" fill sizes="(max-width: 600px) 110px, 180px"/></div>
        <div><Eyebrow>{a.category}</Eyebrow><h3>{a.title}</h3><p>{a.intro}</p></div><ArrowUpRight className="row-arrow" size={19}/>
      </Link>)}</div>
    </div>
  </section>
}
export function HomeJourney(){
  const milestones=[
    ['2014','Morehouse College','Graduated from Morehouse, beginning a path across technology, business, and community development.'],
    ['2015','National Recognition','Black Enterprise profiled Ryan’s ambitions in the technology industry.'],
    ['2026','A Story of Resilience','NYC Health + Hospitals documented his experience with homelessness, care, and finding a home.'],
    ['Today','Building Opportunity','Ryan leads initiatives through Ryan Rucker Capital, RKR Management Operations, and YoungAndBlack.org.']
  ];
  return <section className="wrap journey-home"><SectionHeading label="About Ryan" title="The Journey So Far" link="/about" linkText="Full Biography"/>
    <div className="milestones">{milestones.map(([year,title,desc])=><article key={year}><span>{year}</span><h3>{title}</h3><p>{desc}</p></article>)}</div>
  </section>
}
export function HomeMedia(){
  return <section className="wrap home-media"><SectionHeading label="Media & Press" title="Coverage & Recognition" link="/media" linkText="Explore Media"/>
    <div className="media-highlights"><a href={hospitalUrl} target="_blank" rel="noreferrer"><Eyebrow>NYC Health + Hospitals · 2026</Eyebrow><h3>Housing for Health</h3><p>Ryan’s story of finding housing and care appears in the health system’s announcement.</p><span className="text-link">Read the Announcement <ArrowUpRight size={17}/></span></a>
    <Link href="/media"><Eyebrow>Black Enterprise · 2015</Eyebrow><h3>Entrepreneurship in Technology</h3><p>National coverage of Ryan’s early ambitions in the technology industry.</p><span className="text-link">View Media Mentions <ArrowRight size={17}/></span></Link></div>
  </section>
}
