import { ProjectMedia } from "../components/ProjectMedia";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SEO } from "../components/SEO";
import { Link } from "react-router";
import { useParams } from "react-router";
import { projects } from "../data/creative-projects";
export default function ProjectDetail(){
 const {slug}=useParams(); const project=projects.find(p=>p.slug===slug);
 if(!project)return <div className="min-h-screen flex flex-col"><Header/><main className="flex-1 p-12"><h1>Project not found</h1><Link to="/projects">Back to projects</Link></main><Footer/></div>;
 return <div className="min-h-screen flex flex-col"><SEO title={project.title+" | Jennifer Kropke"} description={project.description} canonical={"https://jenniferkropke.com/projects/"+project.slug}/><Header/>
 <main className="flex-1"><section className="bg-slate-950 text-white py-16 px-6"><div className="max-w-6xl mx-auto"><Link to="/projects" className="text-purple-200 hover:underline">← All projects</Link><div className="grid md:grid-cols-2 gap-10 items-center mt-8"><div><p className="text-purple-200 font-semibold mb-3">{project.status}</p><h1 className="text-4xl md:text-5xl font-bold leading-tight">{project.title}</h1><p className="text-xl text-slate-300 mt-4">{project.role}</p></div>{project.image&&<img src={project.image} alt={project.title} className={"w-full rounded-2xl max-h-80 "+"object-cover"}/>}</div></div></section>
 <section className="max-w-5xl mx-auto px-6 py-16"><p className="text-lg md:text-xl leading-relaxed text-slate-700 mb-8">{project.description}</p>{project.slug==="adpkids"&&<p className="text-gray-600 mb-8">American Dance Party for Kids is a Barry Edwards Productions LLC production currently in development.</p>}<h2 className="text-3xl font-bold mb-6">My contributions</h2><div className="grid sm:grid-cols-2 gap-5">{project.highlights.map(h=><article key={h.title} className="border rounded-xl p-6"><h3 className="text-xl font-semibold text-purple-800 mb-2">{h.title}</h3><p className="text-gray-700">{h.text}</p>{h.url&&(h.url.startsWith("/")?<Link to={h.url} className="inline-block mt-4 font-semibold text-purple-700 hover:underline">Learn more →</Link>:<a href={h.url} target="_blank" rel="noreferrer" className="inline-block mt-4 font-semibold text-purple-700 hover:underline">Explore related work ↗</a>)}</article>)}</div>
 {project.link&&(project.link.startsWith("/")?<Link className="inline-block mt-8 text-purple-700 font-semibold hover:underline" to={project.link}>Explore more →</Link>:<a className="inline-block mt-8 text-purple-700 font-semibold hover:underline" href={project.link} target="_blank" rel="noreferrer">Visit project website ↗</a>)}{project.slug==="barry-edwards-productions"&&<a href="https://www.youtube.com/@BarryEdwardsPro" className="block mt-3 text-purple-700 font-semibold hover:underline" target="_blank" rel="noreferrer">Watch BEP on YouTube ↗</a>}
 {project.media && <ProjectMedia media={project.media}/>}
 </section><section className="bg-purple-50 text-center p-12"><h2 className="text-2xl font-bold mb-4">Explore more of my creative work</h2><Link to="/portfolio" className="text-purple-700 font-semibold hover:underline">View portfolio →</Link></section></main><Footer/></div>;
}
