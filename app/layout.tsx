import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/header';
import { profile } from '@/lib/content';
import './globals.css';
export const metadata: Metadata = {title:{default:'Phoebe Zhang — Graphic Designer',template:'%s · Phoebe Zhang'},description:'Independent graphic designer specializing in brand identity, editorial design, and thoughtful visual experiences.'};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>) {return <html lang="en"><body><a href="#main" className="skip-link">Skip to content</a><div className="shell"><Header/><main id="main">{children}</main><footer><Link href="/" className="footer-name">{profile.name}</Link><span>Independent by design.</span><span>© {new Date().getFullYear()}</span><a href="#main">Back to top ↑</a></footer></div></body></html>}
