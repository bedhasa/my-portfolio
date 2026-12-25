"use client";

import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const navItems = [
  ["Home", "/#home"], ["About", "/#about"], ["Projects", "/#projects"],
  ["Services", "/#services"], ["Blog", "/#blog"], ["Certificates", "/#certificates"],
  ["Achievements", "/#achievements"], ["Contact", "/#contact"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><nav className="nav-wrap" aria-label="Primary navigation"><Link className="brand" href="/#home" aria-label="Bedasa Negash home"><Image src="/images/nav-logo.png" alt="Bedasa Negash logo" width={88} height={52} priority /></Link><div className={`nav-links${open ? " nav-open" : ""}`}>{navItems.map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)}>{label}</Link>)}</div><div className="nav-actions"><button className="cv-link" type="button" disabled title="Add your resume PDF at public/resume.pdf to enable this download"><Download size={15} /> CV soon</button><button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open}>{open ? <X size={20} /> : <Menu size={20} />}</button></div></nav></header>;
}
