"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { FiMoon, FiSun } from "react-icons/fi";

export function Signature({ home = false }: { home?: boolean }) {
  return (
    <Link
      href={home ? "#home" : "/"}
      className="inline-flex items-center gap-2.5 text-base tracking-tight hover:text-blue-400"
      aria-label="고두범 포트폴리오 홈"
    >
      <Image src="/brand-mark.svg" alt="" width={36} height={36} loading="eager" />
      <span className="flex flex-col gap-1 leading-none">
        <strong>고두범</strong>
        <span lang="en" className="text-[9px] tracking-[0.16em] text-blue-300 max-[360px]:tracking-normal">PORTFOLIO</span>
      </span>
    </Link>
  );
}

export function ThemeSwitch() {
  useEffect(() => {
    try {
      if (localStorage.getItem("portfolio-theme") === "light") {
        document.documentElement.dataset.theme = "light";
      }
    } catch {
      // The current document still retains the theme if storage is blocked.
    }
  }, []);

  function toggle() {
    const theme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme persistence is optional.
    }
  }

  return (
    <button
      type="button"
      className="grid size-11 shrink-0 cursor-pointer place-items-center text-zinc-300 hover:text-blue-400"
      onClick={toggle}
    >
      <span className="hidden [[data-theme=light]_&]:block">
        <FiMoon size={18} /><span className="sr-only">다크 모드로 전환</span>
      </span>
      <span className="[[data-theme=light]_&]:hidden">
        <FiSun size={19} /><span className="sr-only">라이트 모드로 전환</span>
      </span>
    </button>
  );
}
