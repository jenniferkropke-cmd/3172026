import { Link } from "react-router";
import type { CreativeProject } from "../data/creative-projects";
export function ProjectCard({project}:{project:CreativeProject}) {
 return <Link to={"/projects/"+project.slug} className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white hover:shadow-lg transition-shadow focus-visible:ring-2 focus-visible:ring-purple-600">
 {project.image ? <img src={project.image} alt={project.title} loading="lazy" className={"w-full h-56 "+(project.slug==="barry-edwards-productions"?"object-contain bg-slate-950 p-6":"object-cover")}/> : <div className="h-56 bg-gradient-to-br from-violet-950 via-purple-800 to-pink-700 flex items-center p-8"><span className="text-3xl font-bold text-white leading-tight">{project.title}</span></div>}
 <div className="p-6"><p className="text-xs uppercase tracking-wider font-semibold text-purple-700 mb-2">{project.status}</p><h3 className="text-xl font-semibold text-slate-900 group-hover:text-purple-700">{project.title}</h3><p className="text-sm text-gray-600 mt-2">{project.role}</p><span className="block text-sm font-semibold text-purple-700 mt-4">Explore project →</span></div>
 </Link>;
}
