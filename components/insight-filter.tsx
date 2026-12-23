import Link from 'next/link';
import {articles} from '@/lib/content';
import {ArticleCards} from '@/components/site';
export const insightTopics=[...new Set(articles.map(a=>a.category))];
export function topicHref(topic:string){return '/insights?topic='+encodeURIComponent(topic)}
export function InsightFilter({selected='All topics'}:{selected?:string}){
  const topic=['All topics',...insightTopics].includes(selected)?selected:'All topics';
  return <><div className="topic-filters" aria-label="Browse by topic">{['All topics',...insightTopics].map(t=><Link key={t} href={t==='All topics'?'/insights':topicHref(t)} aria-current={topic===t?'page':undefined}>{t}</Link>)}</div>
    <ArticleCards topic={topic}/></>
}
