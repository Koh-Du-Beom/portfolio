import type { ReactNode } from "react";
import HeroSection from "@/components/sections/HeroSection";
import ProjectViewer from "@/components/ui/ProjectViewer";
import styles from "@/components/sections/Explorer.module.css";

export default function SeoPageShell({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <HeroSection />
      <main>{children}</main>
      <ProjectViewer />
    </div>
  );
}
