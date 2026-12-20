"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Signature, ThemeSwitch } from "@/components/ui/SiteControls";
import styles from "@/components/home/Portfolio.module.css";

const links = [
  { href: "/projects", name: "Projects" },
  { href: "/experience", name: "Career" },
  { href: "/skills", name: "Skills" },
  { href: "/about", name: "Profile" },
];

export default function HeroSection() {
  const pathname = usePathname();
  const [inCareer, setInCareer] = useState(false);

  useEffect(() => {
    const home = document.getElementById("home");
    if (!home) return;
    const observer = new IntersectionObserver(([entry]) => {
      setInCareer(entry.intersectionRatio < .5);
    }, { threshold: .5 });
    observer.observe(home);
    return () => observer.disconnect();
  }, []);

  return (
    <header className={styles.header}>
      <Signature home={pathname === "/"} />
      <nav aria-label="주요 메뉴">
        {links.map(({ href, name }) => pathname === "/" && href === "/experience" ? (
          <a key={href} href="#career" aria-current={inCareer ? "location" : undefined}>{name}</a>
        ) : (
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{name}</Link>
        ))}
      </nav>
      <ThemeSwitch />
    </header>
  );
}
