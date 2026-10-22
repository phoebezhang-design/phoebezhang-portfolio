import type {Metadata} from 'next';
import ProjectGrid from '@/components/project-grid';
export const metadata: Metadata = {title:'Portfolio'};
export default function Portfolio(){return <><section className="page-intro"><span className="eyebrow">01 / Portfolio</span><h1>A selection of<br/><span className="serif">visual stories.</span></h1><p>Identity, print, and digital. Different expressions, one considered approach.</p><p className="sample-note">Concept projects with placeholder artwork, ready to make your own.</p></section><section className="portfolio-work"><ProjectGrid/></section></>}
