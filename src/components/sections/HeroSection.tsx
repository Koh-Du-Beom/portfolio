"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiGrid } from "react-icons/fi";
import { LuBlocks } from "react-icons/lu";
import { Signature, ThemeSwitch } from "@/components/ui/SiteControls";
import styles from "@/components/home/Portfolio.module.css";

const links = [
  { href: "/about", name: "Profile" },
  { href: "/experience", name: "Career" },
  { href: "/skills", name: "Skills" },
];

function ProjectMenu({ pathname }: { pathname: string }) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [mode, setMode] = useState<"hover" | "open" | null>(null);
  const open = mode !== null;

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!root.current?.contains(event.target as Node)) setMode(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (root.current?.contains(document.activeElement)) trigger.current?.focus();
      setMode(null);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div ref={root} className={styles.projectMenu}
      onPointerEnter={e => { if (e.pointerType === "mouse") setMode(current => current ?? "hover"); }}
      onPointerLeave={() => setMode(current => current === "hover" ? null : current)}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setMode(null); }}
      onKeyDown={e => {
        if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
        e.preventDefault();
        const items = Array.from(e.currentTarget.querySelectorAll("a"));
        const index = items.findIndex(item => item === e.target);
        const next = e.key === "ArrowDown" ? index + 1 : index <= 0 ? items.length - 1 : index - 1;
        setMode("open");
        requestAnimationFrame(() => items[next % items.length].focus());
      }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="project-links"
        data-current={pathname === "/projects" || pathname.startsWith("/projects/")}
        onClick={() => setMode(current => current === "open" ? null : "open")}>
        Projects <FiChevronDown aria-hidden />
      </button>
      <div id="project-links" className={styles.projectLinks} hidden={!open}>
        <Link href="/projects" aria-current={pathname === "/projects" ? "page" : undefined} onClick={() => setMode(null)}>
          <FiGrid aria-hidden /> Main Projects
        </Link>
        <Link href="/projects/toy" aria-current={pathname === "/projects/toy" ? "page" : undefined} onClick={() => setMode(null)}>
          <LuBlocks aria-hidden /> Toy Projects
        </Link>
      </div>
    </div>
  );
}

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
          <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
            {name}
          </Link>
        ))}
        <ProjectMenu pathname={pathname} />
      </nav>
      <ThemeSwitch />
    </header>
  );
}
