"use client";

import { useState } from "react";
import { ArrowUpRight, Github, Lock, ArrowDown, Code2, Search, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { projectData, type ProjectData } from "@/data/projectData";

// Curated for software engineering, applied AI and full-stack recruiting.
// Deliberately independent of repository update timestamps and stars.
const featured = ["praxirence","nexus-scholar","christ-attendance","agricultural-vision-spectral-analytics","medishield","event-pictures","roshan-enterprises","credex"];
const ordered = [...featured.flatMap(slug => projectData.filter(p => p.slug === slug)), ...projectData.filter(p => !featured.includes(p.slug))];
const filters = ["Selected work", "AI & research", "Full-stack", "Frontend", "Tools", "All projects"] as const;
type Filter = typeof filters[number];
const aiProjects = new Set(["medishield","praxirence","nexus-scholar","agricultural-vision-spectral-analytics","credex","yolo11-deep-learning"]);
const editorial: Record<string, {label:string; summary:string; evidence:string[]; diagram?:string[]}> = {
  medishield:{label:"Applied AI / Privacy engineering",summary:"A CPU-only privacy pipeline for multilingual clinical data, designed to remove personal identifiers without losing medical context.",evidence:["Offline execution","Multilingual PII detection","QA and documented limitations"],diagram:["Clinical records","Privacy pipeline","Sanitized output"]},
  praxirence:{label:"Healthcare / AI systems",summary:"Ambient clinical documentation concept combining speech transcription, structured notes and doctor/patient mobile experiences.",evidence:["Speech-to-note pipeline","Mobile + API architecture","Privacy-oriented design"]},
  "nexus-scholar":{label:"Research infrastructure / Data engineering",summary:"A research literature platform connecting document ingestion, semantic extraction, vector indexing and interactive knowledge graphs.",evidence:["PostgreSQL + pgvector","Knowledge graph","Literature ingestion"]},
  "christ-attendance":{label:"Full-stack / Identity engineering",summary:"A mobile-first attendance dashboard with documented OIDC + PKCE authentication and interactive academic planning.",evidence:["OIDC + PKCE","Attendance calculation","Installable PWA"],diagram:["Identity provider","Secure session","Academic dashboard"]},
  "agricultural-vision-spectral-analytics":{label:"Computer vision / University research",summary:"Confidential university-guided research on image curation and visual-spectral dataset standardization.",evidence:["U2-Net segmentation","Image preprocessing","Multimodal datasets"]},
  "event-pictures":{label:"Systems / Agent orchestration",summary:"A campus grid game with distinct coordination, media and scoring agents, plus server-owned rounds and recovery.",evidence:["A2A JSON-RPC","SQLite persistence","Server-side scoring"],diagram:["Coordinator","Media + judge agents","Live game state"]},
  "roshan-enterprises":{label:"Commerce / Retail & wholesale",summary:"A dual-channel commerce platform with guest browsing, authenticated checkout and order history.",evidence:["Retail and wholesale journeys","Firebase authentication","Virtualized product lists"]},
  "gmt-mart":{label:"Commerce / Full-stack product",summary:"A grocery storefront with a Next.js interface, API backend and PostgreSQL data layer.",evidence:["Commerce workflows","Express API","PostgreSQL"]},
  credex:{label:"Fintech / AI-assisted analytics",summary:"An AI-spend auditing application with cost calculations, recommendations and a savings dashboard.",evidence:["Audit engine","Analytics dashboard","AI assistant"]},
  "open-source-hub":{label:"Engineering / Open source",summary:"Collaborative Python algorithms with automated tests and CI.",evidence:["Graph traversal","Search algorithms","Unit tests"],diagram:["Algorithms","Test suite","CI checks"]},
  unichrist:{label:"Full-stack / Campus prototype",summary:"Independent university portal prototype with programme discovery and campus navigation.",evidence:["ASP.NET Core","Razor views","Programme finder"],diagram:["Campus pages","Programme finder","Portal navigation"]},
  adlure:{label:"Frontend / Digital experience",summary:"An editorial marketing experience for a UK expansion concept.",evidence:["Next.js","Responsive layout","Motion design"],diagram:["Brand story","Services","Contact"]},
};

function ProjectVisual({ project, large }: {project:ProjectData;large:boolean}) {
  const [failed,setFailed] = useState(false);
  const details = editorial[project.slug];
  if (project.image && !failed) return (
    <div className={`relative overflow-hidden bg-muted border-b border-border/70 ${large ? "min-h-[245px] aspect-[16/10] lg:aspect-auto lg:min-h-[390px]" : "aspect-[16/10]"}`}>
      <Image src={project.image} alt={project.thumbnailAlt || project.title} fill sizes={large?"(max-width: 1024px) 100vw, 55vw":"(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"} className="object-contain object-top p-2 transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.025]" onError={()=>setFailed(true)} />
      {project.slug==="unichrist"&&<span className="absolute bottom-2 left-2 text-[10px] font-medium bg-background/95 text-foreground px-2 py-1 border border-border rounded">Browser test screenshot</span>}
    </div>
  );
  const nodes = details?.diagram || project.techStack.slice(0,3);
  return <div className={`relative flex flex-col justify-between overflow-hidden border-b border-border/70 bg-[#132721] text-[#edf5ee] p-5 sm:p-7 ${large?"min-h-[280px] lg:min-h-[390px]":"min-h-[188px] aspect-[16/10]"}`}>
    <div className="flex items-center justify-between text-[10px] uppercase tracking-[.16em] text-[#a9c9b7]"><span>System overview</span><Code2 size={18} aria-hidden="true"/></div>
    <div className="space-y-2 py-5">
      {nodes.map((node,i)=><div key={node} className="flex gap-3 items-center border border-white/20 rounded-md px-3 py-2.5"><span className="font-mono text-[10px] text-[#a9c9b7]">{String(i+1).padStart(2,"0")}</span><span className="text-sm sm:text-base font-medium">{node}</span></div>)}
    </div>
    <p className="text-[10px] uppercase tracking-widest text-[#a9c9b7]">Architecture illustration · not a product screenshot</p>
  </div>;
}

function ProjectCard({project,index,large=false}:{project:ProjectData;index:number;large?:boolean}) {
  const details=editorial[project.slug];
  return <article className={`portfolio-project-card group relative flex flex-col overflow-hidden border border-border bg-card rounded-xl transition-[border-color,box-shadow] duration-300 hover:border-primary/60 hover:shadow-lg focus-within:border-primary ${large?"lg:grid lg:grid-cols-[1.15fr_1fr]":""}`}>
    <ProjectVisual project={project} large={large}/>
    <div className={`flex flex-col flex-1 min-w-0 ${large?"p-6 sm:p-9 lg:p-10":"p-5 sm:p-6"}`}>
      <div className="flex justify-between items-start gap-3 mb-4 text-[11px] uppercase tracking-[.12em] font-medium text-muted-foreground">
        <span>{details?.label || project.category}</span><span className="font-mono shrink-0">{String(index+1).padStart(2,"0")}</span>
      </div>
      <h3 className={`font-semibold tracking-tight leading-[1.12] text-foreground ${large?"text-3xl sm:text-4xl lg:text-5xl":"text-xl sm:text-2xl"}`}><Link href={`/case-study/${project.slug}`} className="hover:text-primary transition-colors">{project.title}</Link></h3>
      <p className="text-muted-foreground mt-3 text-sm sm:text-base leading-relaxed">{details?.summary || project.description}</p>
      {details && <ul className="mt-5 space-y-2 border-t border-border pt-4">{details.evidence.map(item=><li key={item} className="flex items-start gap-2 text-xs sm:text-sm text-foreground/85"><span aria-hidden="true" className="mt-[.45em] size-1.5 shrink-0 rounded-full bg-primary"/>{item}</li>)}</ul>}
      <div className="flex flex-wrap gap-1.5 mt-5 mb-6">{project.techStack.slice(0,large?6:4).map(tech=><span key={tech} className="text-[11px] px-2 py-1 border border-border rounded text-muted-foreground">{tech}</span>)}{project.techStack.length>(large?6:4)&&<span className="text-[11px] px-2 py-1 text-muted-foreground">+{project.techStack.length-(large?6:4)}</span>}</div>
      <div className="mt-auto pt-4 border-t border-border flex flex-wrap items-center gap-x-4 gap-y-3 text-sm">
        <Link href={`/case-study/${project.slug}`} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline min-h-10">Case study <ArrowUpRight size={15}/></Link>
        {project.githubUrl&&!project.isPrivate&&<a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-10 text-muted-foreground hover:text-foreground"><Github size={15}/>Code</a>}
        {project.demoUrl&&<a href={project.demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 min-h-10 text-muted-foreground hover:text-foreground">Demo <ArrowUpRight size={14}/></a>}
        {project.isPrivate&&<span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Lock size={12}/>Restricted source</span>}
      </div>
    </div>
  </article>;
}

export function ProjectsSection(){
  const [filter,setFilter]=useState<Filter>("Selected work");
  const [expanded,setExpanded]=useState(false);
  const [query,setQuery]=useState("");
  const normalized=query.trim().toLowerCase();
  const filtered=filter==="Selected work"?ordered.filter(p=>featured.includes(p.slug)):filter==="AI & research"?ordered.filter(p=>aiProjects.has(p.slug)):filter==="All projects"?ordered:ordered.filter(p=>p.category===(filter==="Full-stack"?"Full-Stack":filter));
  const matches=filtered.filter(p=>!normalized || [p.title,p.subtitle,p.description,p.category,...p.techStack].join(" ").toLowerCase().includes(normalized));
  const curated=filter==="Selected work"&&!normalized;
  const list=filter==="All projects"&&!expanded&&!normalized?matches.slice(0,12):matches;
  return <section id="projects" aria-label="Selected engineering work" className="scroll-mt-24 py-16 md:py-24 px-4 sm:px-8 lg:px-12 bg-background border-y border-border/60">
    <div className="max-w-7xl mx-auto">
      <div className="grid md:grid-cols-[1.3fr_1fr] items-end gap-6 mb-10">
        <div><p className="text-xs tracking-[.2em] uppercase font-medium text-primary mb-4">01 / Selected engineering work</p><h2 className="text-[clamp(2.6rem,6vw,5.5rem)] leading-[.98] tracking-[-.055em] font-semibold text-foreground">Build systems.<br/>Solve real problems.</h2></div>
        <p className="max-w-md text-base sm:text-lg text-muted-foreground leading-relaxed">Selected for technical depth, applied AI, architecture, and real-world workflows. Explore the implementation, not just the interface.</p>
      </div>
      <div className="mb-5 flex flex-col sm:flex-row gap-3 sm:items-center justify-between"><div className="flex items-center gap-3 text-sm text-muted-foreground"><span className="font-mono text-primary">{String(featured.length).padStart(2,"0")}</span> featured systems <span aria-hidden="true">/</span> {ordered.length} projects in archive</div><div className="relative w-full sm:max-w-sm"><Search aria-hidden="true" size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"/><input aria-label="Search projects by name or technology" placeholder="Search projects or technologies…" value={query} onChange={e=>{setQuery(e.target.value);setFilter("All projects");setExpanded(true)}} className="w-full rounded-lg border border-border bg-card py-3 pl-10 pr-10 text-sm text-foreground placeholder:text-muted-foreground"/>{query&&<button type="button" aria-label="Clear project search" className="absolute right-2 top-1/2 -translate-y-1/2 p-2" onClick={()=>setQuery("")}><X size={16}/></button>}</div></div>
      <div className="flex flex-wrap items-center gap-2 border-y border-border py-4 mb-8" aria-label="Filter project collection">
        {filters.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>{setFilter(f);setExpanded(false);setQuery("")}} className={`min-h-11 px-3.5 rounded-md border text-sm font-medium transition-colors ${filter===f?"bg-foreground text-background border-foreground":"border-transparent text-muted-foreground hover:text-foreground hover:border-border"}`}>{f}</button>)}
        <span className="ml-auto text-xs text-muted-foreground" aria-live="polite">{matches.length} projects</span>
      </div>
      {curated&&list[0]&&<div className="mb-5"><ProjectCard project={list[0]} index={0} large/></div>}
      <div className={`grid gap-5 grid-cols-1 sm:grid-cols-2 ${curated?"":"lg:grid-cols-3"}`}>
        {(curated?list.slice(1,3):list).map((p,i)=><ProjectCard key={p.slug} project={p} index={curated?i+1:i}/>)}
      </div>
      {curated&&<div className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-5">{list.slice(3).map((p,i)=><ProjectCard key={p.slug} project={p} index={i+3}/>)}</div>}
      {list.length===0&&<div className="rounded-xl border border-dashed border-border p-10 text-center"><p className="font-semibold">No matching projects</p><p className="mt-2 text-sm text-muted-foreground">Try another project name or technology.</p><button type="button" className="mt-4 text-primary underline" onClick={()=>{setQuery("");setFilter("All projects");setExpanded(true)}}>Reset search</button></div>}
      <div className="mt-10 flex flex-wrap justify-center gap-4">
        {filter==="Selected work"&&<button type="button" onClick={()=>{setFilter("All projects");setExpanded(true)}} className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">Explore all {ordered.length} projects <ArrowDown size={16}/></button>}
        {filter==="All projects"&&!normalized&&matches.length>12&&<button type="button" onClick={()=>setExpanded(v=>!v)} className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold hover:bg-muted">{expanded?"Show fewer":`Show all ${matches.length}`} <ArrowDown size={16}/></button>}
        <a href="https://github.com/M20A03" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium hover:underline"><Github size={18}/>GitHub profile <ArrowUpRight size={15}/></a>
      </div>
    </div>
  </section>;
}
