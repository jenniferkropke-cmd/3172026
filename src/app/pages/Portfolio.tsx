import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { SEO } from "../components/SEO";
import { Link, useSearchParams } from "react-router";
import { useState } from "react";
import { Search, SlidersHorizontal, ChevronDown, ChevronUp, ArrowUpRight } from "lucide-react";
import { disciplines, projects, portfolioWork, type PortfolioWork } from "../data/creative-projects";

const labelFor = (id:string) => disciplines.find(d=>d.id===id)?.label ?? id;

function WorkCard({item,showImage}:{item:PortfolioWork;showImage:boolean}) {
  return <article className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col">
    {showImage && item.image && <img src={item.image} alt={item.title} loading="lazy" decoding="async" className="w-full h-40 object-contain bg-slate-950" />}
    <div className="p-5 flex flex-col flex-1">
      <h3 className="text-lg font-semibold text-slate-950 leading-snug">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">{item.description}</p>
      <div className="flex flex-wrap gap-1.5 mt-4">{item.tags.map(tag=><span key={tag} className="rounded-md bg-purple-50 px-2 py-1 text-xs font-medium text-purple-800">{labelFor(tag)}</span>)}</div>
      {item.url ? item.url.startsWith("/") ? <Link to={item.url} className="mt-4 text-sm font-semibold text-purple-700 hover:underline">{item.linkLabel || "Explore work"} →</Link> : <a href={item.url} target="_blank" rel="noreferrer" className="mt-4 text-sm font-semibold text-purple-700 hover:underline">{item.linkLabel || "Explore work"} ↗</a> : <Link to={"/projects/"+item.project+"#work-"+item.id} className="mt-4 text-sm font-semibold text-purple-700 hover:underline">View contribution →</Link>}
    </div>
  </article>;
}

export default function Portfolio(){
  const [params,setParams] = useSearchParams();
  const requested = params.get("discipline") || "all";
  const selected = disciplines.some(d=>d.id===requested) ? requested : "all";
  const projectFilter = params.get("project") || "all";
  const [query,setQuery]=useState("");
  const [expanded,setExpanded]=useState<Set<string>>(new Set());
  const setFilter=(key:string,value:string)=>{
    const next = new URLSearchParams(params);
    if(value==="all")next.delete(key); else next.set(key,value);
    setExpanded(new Set()); setParams(next,{preventScrollReset:true});
  };
  const clear=()=>{setQuery("");setParams({},{preventScrollReset:true});setExpanded(new Set());};
  const matches=portfolioWork.filter(item=>{
    const project=projects.find(p=>p.slug===item.project);
    const searchable=[item.title,item.description,project?.title,project?.status,...item.tags.map(labelFor)].join(" ").toLowerCase();
    return (selected==="all" || item.tags.some(tag=>tag===selected)) && (projectFilter==="all" || item.project===projectFilter) && searchable.includes(query.trim().toLowerCase());
  });
  const groups=projects.map(project=>({project,items:matches.filter(item=>item.project===project.slug)})).filter(group=>group.items.length);
  const filtered=selected!=="all"||projectFilter!=="all"||query.trim()!=="";
  return <div className="min-h-screen flex flex-col">
    <SEO title="Creative Portfolio | Jennifer Kropke" description="Explore creative work by discipline: music and songwriting, dance and choreography, design, photography, audio, video, websites and entertainment." canonical="https://jenniferkropke.com/portfolio"/>
    <Header/>
    <main className="flex-1 bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-violet-950 to-purple-900 text-white px-6 py-16 md:py-20">
        <div className="max-w-6xl mx-auto">
          
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-5">Creative portfolio</h1>
          <p className="text-xl text-slate-200 max-w-3xl">From writing original songs and creating choreography to building brands, producing shows and designing digital experiences. Explore individual contributions, grouped by the projects that brought them to life.</p>
          <div className="flex flex-wrap gap-4 mt-7"><Link to="/projects" className="rounded-lg bg-white text-slate-950 px-5 py-3 font-semibold">Explore full projects</Link><Link to="/contact" className="border border-purple-300 rounded-lg px-5 py-3 font-semibold hover:bg-white/10">Let's work together</Link></div>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-16">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-7 shadow-sm">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2"><SlidersHorizontal className="w-5 h-5 text-purple-700"/> Browse by discipline</h2>
          <div className="flex flex-wrap gap-2" aria-label="Filter by creative discipline">
            {[{id:"all",label:"All work"},...disciplines].map(d=><button key={d.id} type="button" aria-pressed={selected===d.id} onClick={()=>setFilter("discipline",d.id)} className={"rounded-full px-4 py-2 border text-sm font-medium focus-visible:ring-2 focus-visible:ring-purple-600 "+(selected===d.id?"bg-purple-700 text-white border-purple-700":"bg-white text-slate-700 border-slate-200 hover:border-purple-600")}>{d.label}</button>)}
          </div>
          <div className="grid md:grid-cols-[1fr_1fr_auto] gap-4 mt-6 items-end">
            <label className="block"><span className="text-sm font-semibold text-slate-700">Search work</span><div className="flex items-center border border-slate-300 rounded-lg mt-1 px-3"><Search className="w-4 h-4 text-slate-500 shrink-0"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="e.g. songwriting, virtual tour, choreography" className="w-full p-3 bg-transparent text-sm outline-none focus-visible:ring-2 focus-visible:ring-purple-500"/></div></label>
            <label className="block"><span className="text-sm font-semibold text-slate-700">Project</span><select className="mt-1 w-full border border-slate-300 bg-white rounded-lg p-3 text-sm focus:ring-purple-600" value={projectFilter} onChange={e=>setFilter("project",e.target.value)}><option value="all">All projects</option>{projects.map(p=><option key={p.slug} value={p.slug}>{p.title}</option>)}</select></label>
            {filtered&&<button type="button" onClick={clear} className="p-3 font-semibold text-sm text-purple-700 hover:underline">Clear filters</button>}
          </div>
        </div>
        <p aria-live="polite" className="text-sm text-slate-600 mt-6 mb-7">{matches.length} creative contributions across {groups.length} {groups.length===1?"project":"projects"}{selected!=="all"?" · "+labelFor(selected):""}</p>
        {!groups.length&&<div className="bg-white rounded-xl border p-10 text-center"><h3 className="text-xl font-semibold">No matching work</h3><p className="text-gray-600 mt-2">Try a different search or discipline.</p><button onClick={clear} className="text-purple-700 font-semibold mt-4">Clear filters</button></div>}
        <div className="space-y-10">
          {groups.map(({project,items})=>{
            const isExpanded=filtered||expanded.has(project.slug);
            const visible=isExpanded?items:items.slice(0,3);
            return <section key={project.slug} aria-labelledby={"group-"+project.slug} className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
              <div className="flex flex-col sm:flex-row bg-slate-950 text-white">
                {project.image&&<img className="h-44 sm:w-52 sm:h-auto sm:max-h-52 object-cover" src={project.image} alt={project.title} loading="lazy"/>}
                <div className="flex-1 p-6 md:p-7">
                  <p className="text-sm text-purple-200 font-semibold mb-2">{project.status}</p>
                  <h2 id={"group-"+project.slug} className="text-2xl font-bold">{project.title}</h2>
                  <p className="text-slate-300 mt-2 text-sm">{project.role}</p>
                  <Link to={"/projects/"+project.slug} className="inline-flex gap-2 items-center text-purple-100 font-semibold hover:underline mt-4">Full project <ArrowUpRight className="w-4 h-4"/></Link>
                </div>
              </div>
              <div className="p-4 md:p-6 bg-slate-50"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{visible.map(item=><WorkCard key={item.id} item={item} showImage={filtered}/>)}</div>
              {!filtered&&items.length>3&&<button aria-expanded={isExpanded} type="button" onClick={()=>setExpanded(old=>{const next=new Set(old);next.has(project.slug)?next.delete(project.slug):next.add(project.slug);return next;})} className="mt-5 w-full flex justify-center items-center gap-2 text-purple-800 rounded-lg border border-purple-200 bg-white px-4 py-3 font-semibold hover:bg-purple-50">{isExpanded?"Show fewer contributions":"Show all "+items.length+" contributions"} {isExpanded?<ChevronUp className="w-4 h-4"/>:<ChevronDown className="w-4 h-4"/>}</button>}
              </div>
            </section>;
          })}
        </div>
      </section>
      <section className="bg-purple-50 text-center py-12 px-6"><h2 className="text-3xl font-bold mb-4">Let's create something together.</h2><Link to="/contact" className="inline-block px-6 py-3 bg-purple-700 text-white rounded-lg font-semibold">Start a project</Link></section>
    </main><Footer/>
  </div>;
}
