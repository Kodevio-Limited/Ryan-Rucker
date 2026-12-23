import Image from 'next/image';
import {notFound} from 'next/navigation';
import {articles} from '@/lib/content';
import {Eyebrow,TextLink} from '@/components/site';
type Props={params:Promise<{slug:string}>};
export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:Props){const {slug}=await params;return {title:articles.find(a=>a.slug===slug)?.title||'Perspective'}}
export default async function Article({params}:Props){
  const {slug}=await params;const a=articles.find(x=>x.slug===slug);if(!a) notFound();
  return <article className="wrap article-detail"><TextLink href="/insights">All Insights</TextLink><Eyebrow>{a.category} / Perspective</Eyebrow><h1>{a.title}</h1><p className="article-lead">{a.intro}</p><div className="detail-image"><Image src={a.image} alt="" fill sizes="100vw"/></div><div className="prose">{a.paragraphs.map(p=><p key={p}>{p}</p>)}</div></article>
}
