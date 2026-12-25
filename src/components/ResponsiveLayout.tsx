"use client";

import Navbar from "./Navbar";

export default function ResponsiveLayout({ children }: { children: React.ReactNode }) {
  return <><Navbar /><div className="site-content">{children}</div></>;
}
