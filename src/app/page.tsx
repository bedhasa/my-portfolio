"use client";

import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, Database, Download, GraduationCap, Layers3, Mail, Smartphone, X } from "lucide-react";
import { FaGithub, FaLinkedin, FaTelegramPlane } from "react-icons/fa";

const projects = [
  { name: "Campus Maintenance Management System", type: "Web", image: "/images/portfolio.png", description: "A platform for submitting campus maintenance requests, tracking work orders, and coordinating facilities teams.", tech: ["Laravel", "MySQL", "Tailwind CSS"], href: "https://github.com/bedhasa/campus-maintenance-management-system" },
  { name: "Inventory Management System", type: "Web", image: "/images/iot.png", description: "A business system for managing products, stock movement, and inventory records.", tech: ["PHP", "MySQL", "JavaScript"], href: "https://github.com/bedhasa/inventory-management-system" },
  { name: "Ekub System", type: "Applications", image: "/images/ekub.jpg", description: "A digital way to manage members, contributions, and payout schedules for Ekub savings circles.", tech: ["JavaScript", "PHP", "MySQL"], href: "https://github.com/bedhasa/Ekub-system" },
];
const services = [
  [Code2, "Web Development", "Responsive websites and web applications shaped around real user needs."],
  [Layers3, "Frontend Development", "Clear, accessible interfaces built with modern frontend tools."],
  [Code2, "Backend Development", "Reliable application logic, APIs, and integrations."],
  [Database, "Database Design", "Well-structured data models for dependable applications."],
  [Smartphone, "Application Development", "Useful digital tools designed for everyday workflows."],
  [BriefcaseBusiness, "Technical Consulting", "Practical guidance on architecture, technology, and delivery."],
] as const;
const skills = ["Next.js", "React", "JavaScript", "Node.js", "Express", "PostgreSQL", "PHP", "Laravel", "MySQL", "Git"];
const posts = [
  { slug: "building-useful-digital-solutions", title: "Building Useful Digital Solutions", category: "Development", date: "Article", time: "4 min read", text: "Notes on turning everyday problems into focused software." },
  { slug: "lessons-from-full-stack-development", title: "Lessons from Full Stack Development", category: "Engineering", date: "Article", time: "5 min read", text: "A practical look at the choices behind a dependable web application." },
  { slug: "thinking-about-databases", title: "Thinking Clearly About Databases", category: "Databases", date: "Article", time: "3 min read", text: "Why a thoughtful data model makes the rest of a product easier." },
];

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: ReactNode; note?: string }) {
  return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{note && <p className="section-note">{note}</p>}</div>;
}

export default function Home() {
  const [filter, setFilter] = useState("All");
  const [certificateOpen, setCertificateOpen] = useState(false);
  const categories = ["All", "Web", "Applications", "Other"];
  const visible = filter === "All" ? projects : projects.filter((project) => project.type === filter);
  return <main>
    <section id="home" className="hero page-wrap">
      <div className="hero-copy"><p className="eyebrow">Hello, I&apos;m <span>Bedasa Negash</span></p>
        <h1>Building Digital<br /><em>Experiences.</em><br />One Idea at a Time.</h1>
        <p className="hero-sub">Information Systems Graduate <i>·</i> Developer <i>·</i> Problem Solver</p>
        <p className="hero-description">I build useful digital solutions with thoughtful interfaces and dependable technology.</p>
        <div className="hero-actions"><a className="button button-primary" href="#projects">Explore My Work <ArrowRight size={16} /></a><a className="button button-outline" href="#contact">Get in touch</a><button className="button button-cv" type="button" disabled title="Add your resume PDF at public/resume.pdf to enable this download"><Download size={15} /> CV coming soon</button></div>
        <div className="hero-social"><a href="https://github.com/bedhasa" target="_blank" rel="noreferrer"><FaGithub /> GitHub</a><a href="https://linkedin.com/in/bedasa-negash" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn</a></div>
      </div>
      <div className="hero-visual"><div className="portrait-ring" /><div className="portrait-frame"><Image src="/images/profile.jpg" alt="Bedasa Negash" fill priority sizes="(max-width: 700px) 80vw, 440px" className="portrait-image" /></div><div className="hero-caption"><span className="status-dot" /> Full Stack Developer</div><span className="hero-index">01 / PORTFOLIO</span></div>
      <div className="hero-stats"><div><strong>03<span>+</span></strong><small>Selected projects</small></div><div><strong>10<span>+</span></strong><small>Tools & technologies</small></div><div><strong>∞</strong><small>Curiosity</small></div></div>
    </section>

    <section id="about" className="section page-wrap"><SectionHeading eyebrow="A little about me" title={<>Curious by nature.<br /><em>Builder by choice.</em></>} />
      <div className="about-grid"><div className="about-photo"><Image src="/images/heroimg2.png" alt="Bedasa working on a development project" fill sizes="(max-width: 800px) 90vw, 480px" /></div><div className="about-copy"><p>I&apos;m Bedasa Negash, an Information Systems graduate from Hawassa University and a Full Stack Developer. I enjoy working across the stack to turn practical ideas into clear, useful software.</p><p>I&apos;m currently a Full Stack Developer Intern at Twiny Digital Solution, learning from real products and collaborative teams.</p><div className="education"><GraduationCap size={22} /><div><strong>Bachelor of Information Systems</strong><span>Hawassa University</span></div></div><div className="skills-list" aria-label="Technologies">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div><div className="about-actions"><button className="cv-inline" type="button" disabled title="Add your resume PDF at public/resume.pdf to enable this download"><Download size={15} /> CV PDF not added</button><a className="text-link" href="#contact">Let&apos;s connect <ArrowUpRight size={16} /></a></div></div></div>
    </section>

    <section id="projects" className="section page-wrap"><div className="section-row"><SectionHeading eyebrow="Selected work" title={<>Things I&apos;ve <em>built.</em></>} note="A few projects focused on solving useful, everyday problems." /><div className="filters" role="group" aria-label="Filter projects">{categories.map((category) => <button key={category} aria-pressed={filter === category} className={filter === category ? "filter active" : "filter"} onClick={() => setFilter(category)}>{category}</button>)}</div></div>
      <div className="project-grid">{visible.map((project) => <article className="project-card" key={project.name}><a className="project-image" href={project.href} target="_blank" rel="noreferrer" aria-label={`View ${project.name} on GitHub`}><Image src={project.image} alt={`${project.name} project image`} fill sizes="(max-width: 700px) 90vw, 33vw" /><span className="project-open"><ArrowUpRight size={18} /></span></a><div className="project-info"><p className="project-type">{project.type} <span>↗</span></p><h3>{project.name}</h3><p className="project-desc">{project.description}</p><div className="project-bottom"><div className="tag-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div><a className="icon-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`GitHub repository for ${project.name}`}><FaGithub /></a></div></div></article>)}</div>
      <p className="project-footnote">More projects and source code on <a href="https://github.com/bedhasa" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a></p>
    </section>

    <section id="services" className="section page-wrap"><SectionHeading eyebrow="How I can help" title={<>From idea to <em>implementation.</em></>} note="A focused set of development services for practical digital products." /><div className="service-grid">{services.map(([Icon, title, description], i) => <article className="service-item" key={title}><div className="service-number">0{i + 1}</div><Icon size={22} className="service-icon" /><h3>{title}</h3><p>{description}</p></article>)}</div></section>

    <section id="blog" className="section page-wrap"><SectionHeading eyebrow="Notes & ideas" title={<>Thoughts on <em>building.</em></>} note="Short reflections on software, learning, and building." /><div className="blog-grid">{posts.map((post) => <article className="blog-card" key={post.slug}><div className="blog-meta"><span>{post.category}</span><span>{post.date}</span></div><h3>{post.title}</h3><p>{post.text}</p><div className="blog-bottom"><span>{post.time}</span><a className="read-link" href={`/blog/${post.slug}`}>Read article <ArrowUpRight size={14} /></a></div></article>)}</div></section>

    <section id="certificates" className="section page-wrap"><SectionHeading eyebrow="Learning" title={<>Certificates & <em>credentials.</em></>} note="Certificate gallery will be updated when verified documents are added." /><button className="certificate-empty" onClick={() => setCertificateOpen(true)}><div className="certificate-mark"><GraduationCap size={28} /></div><span><strong>No certificates added yet</strong><small>Verified certificate images can be added here later.</small></span><ArrowUpRight size={18} /></button></section>
    {certificateOpen && <div className="modal-backdrop" role="presentation" onClick={() => setCertificateOpen(false)}><div className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-title" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setCertificateOpen(false)} aria-label="Close"><X size={20} /></button><div className="certificate-mark"><GraduationCap size={30} /></div><h2 id="certificate-title">Certificates</h2><p>No verified certificate images have been added yet.</p><button className="text-link" onClick={() => setCertificateOpen(false)}>Close <X size={15} /></button></div></div>}

    <section id="achievements" className="section page-wrap"><SectionHeading eyebrow="Milestones" title={<>The path so <em>far.</em></>} /><div className="timeline"><article><span className="timeline-dot" /><small>Education</small><h3>Bachelor of Information Systems</h3><p>Hawassa University</p></article><article><span className="timeline-dot" /><small>Professional experience</small><h3>Full Stack Developer Intern</h3><p>Twiny Digital Solution</p></article><article><span className="timeline-dot" /><small>Personal work</small><h3>Building practical software</h3><p>Web systems and applications shaped around real needs.</p></article></div></section>

    <section id="contact" className="contact-section page-wrap"><div><p className="eyebrow">Have a project in mind?</p><h2>Let&apos;s make something<br /><em>useful together.</em></h2><p className="contact-copy">Tell me what you&apos;re working on. I&apos;d be glad to hear from you.</p><form className="contact-form" onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const subject = String(data.get("subject")); const body = `From: ${data.get("name")} (${data.get("email")})\n\n${data.get("message")}`; window.location.href = `mailto:bdhsane@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`; }}><label>Name<input name="name" required autoComplete="name" /></label><label>Email<input name="email" type="email" required autoComplete="email" /></label><label>Subject<input name="subject" required /></label><label>Message<textarea name="message" required rows={4} /></label><button className="button button-primary" type="submit">Open email app <ArrowRight size={16} /></button><p className="form-note">Your email app will open with your message ready to send.</p></form><div className="contact-details"><a href="mailto:bdhsane@gmail.com"><Mail size={16} /> bdhsane@gmail.com</a><span>Addis Ababa, Ethiopia</span></div></div><div className="contact-social"><a href="https://github.com/bedhasa" target="_blank" rel="noreferrer"><FaGithub /> GitHub <ArrowUpRight size={16} /></a><a href="https://linkedin.com/in/bedasa-negash" target="_blank" rel="noreferrer"><FaLinkedin /> LinkedIn <ArrowUpRight size={16} /></a><a href="https://t.me/kun_anta7" target="_blank" rel="noreferrer"><FaTelegramPlane /> Telegram <ArrowUpRight size={16} /></a></div></section>
    <footer className="site-footer page-wrap"><a href="#home" className="brand">BN<span>.</span></a><p>Designed & built by Bedasa Negash</p><a href="#home" className="back-top">Back to top <ArrowDown size={14} /></a></footer>
  </main>;
}
