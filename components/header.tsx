'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { profile } from '@/lib/content';
export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header"><Link href="/" className="wordmark" onClick={() => setOpen(false)}>{profile.name}<span className="accent">®</span></Link><button className="menu-toggle" aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}>{open ? 'Close −' : 'Menu +'}</button><nav id="navigation" aria-label="Main navigation" className={open ? 'navigation is-open' : 'navigation'}>{[['Home','/'],['Portfolio','/portfolio'],['About','/about'],['Contact','/contact']].map(([label,href]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}<span className="nav-dot" /></Link>)}</nav></header>;
}
