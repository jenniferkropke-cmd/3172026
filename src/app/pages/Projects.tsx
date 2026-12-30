import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SEO } from "../components/SEO";
import { Link } from "react-router";
import { projects, featuredProjects } from "../data/creative-projects";
import { ProjectCard } from "../components/ProjectCard";
export default function Projects(){
 return <div className="min-h-screen flex flex-col"><SEO title="Projects | Jennifer Kropke" description="Explore entertainment production, creative direction, digital media, design and independent artistic projects." canonical="https://jenniferkropke.com/projects"/><Header/>
 <main className="flex-1"><section className="bg-slate-950 text-white py-20 px-6"><div className="max-w-6xl mx-auto"><h1 className="text-5xl md:text-6xl font-bold mb-4">Projects</h1><p className="text-xl text-slate-300 max-w-3xl">A collection of ideas brought to life through entertainment, design, digital media and storytelling.</p></div></section>
 <section className="max-w-6xl mx-auto px-6 py-16"><h2 className="text-3xl font-bold mb-8">Current work & featured projects</h2><div className="grid sm:grid-cols-2 gap-8">{featuredProjects.map(p=><ProjectCard key={p.slug} project={p}/>)}</div></section>
 <section className="bg-gray-50 py-16 px-6"><div className="max-w-6xl mx-auto"><h2 className="text-3xl font-bold mb-3">Past projects & selected earlier work</h2><p className="text-gray-600 mb-8">A look back at creative collaborations and completed work.</p><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">{projects.slice(4).map(p=><ProjectCard key={p.slug} project={p}/>)}</div></div></section>
 <section className="text-center py-16 px-6"><h2 className="text-3xl font-bold mb-5">Have a project in mind?</h2><Link className="inline-block bg-purple-700 text-white rounded-lg px-7 py-3 font-semibold" to="/contact">Let's work together</Link></section></main><Footer/></div>;
}
