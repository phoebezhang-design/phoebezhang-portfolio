import type {Metadata} from 'next';
import ProjectGrid from '@/components/project-grid';
export const metadata: Metadata = {title:'Portfolio'};
export default function Portfolio(){return <><section className="page-intro"><h1>A selection of<br/><span className="serif">visual stories.</span></h1><p>Brand identity, visual communications and marketing campaigns. Explore my work through the project previews or download the full PDF collections.</p></section><section className="portfolio-work"><ProjectGrid/></section></>}
