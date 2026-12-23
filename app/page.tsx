import Link from 'next/link';
import {ArrowRight, BookOpen} from 'lucide-react';
import {PillarStrip,StoryBlock,SectionHeading,HomeWorkCards,ImpactBanner,Education} from '@/components/site';
import {HomeEditorial,HomeJourney,HomeMedia} from '@/components/home-editorial';
import {Newsletter} from '@/components/forms';

export default function Home(){return <>
  <section className="hero"><div className="hero-shade"/><div className="wrap hero-inner">
    <div className="hero-copy"><p className="hero-kicker">Entrepreneur <span>/</span> Innovator <span>/</span> Advocate</p>
      <h1>Ryan Rucker</h1><p className="hero-tagline">Entrepreneur. Innovator.<br/>Advocate for Human Potential.</p><span className="gold-stroke"/>
      <p className="hero-description">Building businesses, products, and communities at the intersection of technology, innovation, culture, and economic opportunity — so that human potential is never limited by circumstance.</p>
      <div className="hero-actions"><Link href="/about" className="gold-button">About Ryan <ArrowRight size={18}/></Link><Link href="/about#my-story" className="outline-button"><BookOpen size={17}/> Read My Story</Link></div>
    </div>
  </div></section>
  <PillarStrip/>
  <StoryBlock/>
  <section className="home-work wrap"><SectionHeading label="My Work" title="Building at the Intersection of Business and Impact" description="I lead and invest in businesses, products, and initiatives that create economic value and meaningful social change."/><HomeWorkCards/></section>
  <div className="wrap impact-wrap"><ImpactBanner/></div>
  <HomeEditorial/><HomeJourney/>
  <Education/><HomeMedia/><Newsletter/>
</>}
