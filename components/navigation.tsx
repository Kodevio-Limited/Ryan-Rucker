'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useRef, useState} from 'react';
import {Menu, Search, X, ArrowUpRight} from 'lucide-react';
import {nav, articles} from '@/lib/content';

function Brand(){return <Link href="/" className="brand" aria-label="Ryan Rucker home"><span className="monogram" aria-hidden="true">R<span>R</span></span><span>Ryan Rucker</span></Link>}
export function Header(){
  const path=usePathname();
  const [menu,setMenu]=useState(false);
  const [query,setQuery]=useState('');
  const dialog=useRef<HTMLDialogElement>(null);
  const results=[...nav,['Contact','/contact'],...articles.map(a=>[a.title,'/insights/'+a.slug])].filter(([title])=>title.toLowerCase().includes(query.toLowerCase().trim()));
  function openSearch(){setQuery('');dialog.current?.showModal()}
  return <header className={'site-header '+(path==='/'?'home-header':'')}>
    <div className="header-inner"><Brand/>
      <nav className="desktop-nav" aria-label="Main navigation">
        {nav.map(([label,href])=><Link key={href} href={href} className={path===href?'active':''}>{label}</Link>)}
      </nav>
      <div className="header-actions"><button className="icon-button search-button" onClick={openSearch} aria-label="Search site"><Search size={22}/></button>
      <Link href="/contact" className="contact-link" onClick={()=>setMenu(false)}>Contact</Link>
      <button className="icon-button menu-button" onClick={()=>setMenu(!menu)} aria-expanded={menu} aria-label={menu?'Close menu':'Open menu'}>{menu?<X/>:<Menu/>}</button></div>
    </div>
    {menu&&<nav className="mobile-nav" aria-label="Mobile navigation">{[...nav,['Contact','/contact']].map(([label,href])=><Link key={href} href={href} onClick={()=>setMenu(false)}>{label}</Link>)}</nav>}
    <dialog ref={dialog} className="search-dialog" onClick={e=>{if(e.target===e.currentTarget) dialog.current?.close()}}>
      <div className="dialog-top"><h2>Search the site</h2><button className="icon-button" onClick={()=>dialog.current?.close()} aria-label="Close search"><X/></button></div>
      <label htmlFor="site-search" className="sr-only">Search pages and articles</label>
      <input id="site-search" autoFocus placeholder="Search pages and articles…" value={query} onChange={e=>setQuery(e.target.value)}/>
      <div className="search-results">{results.length?results.map(([title,href])=><Link key={href} href={href} onClick={()=>dialog.current?.close()}>{title}<ArrowUpRight size={16}/></Link>):<p>No matching pages or articles.</p>}</div>
    </dialog>
  </header>
}
export function Footer(){return <footer className="site-footer"><div className="footer-inner"><Brand/><nav aria-label="Footer navigation">{[...nav,['Contact','/contact']].map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav></div><div className="footer-bottom">© {new Date().getFullYear()} Ryan Rucker <span>New York City</span></div></footer>}
