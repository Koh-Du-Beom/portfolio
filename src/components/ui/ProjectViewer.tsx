"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { projects } from "@/data/projects";
import ProjectModal from "./ProjectModal";

export function openProject(id: string, caseId?: string) {
  const url = new URL(window.location.href);
  // A fragment would send Back to the top of the timeline instead of the selected job.
  if (url.hash === "#career" || url.hash === "#home") {
    url.hash = "";
    window.history.replaceState(null, "", url);
  }
  url.searchParams.set("project", id);
  if (caseId) url.searchParams.set("case", caseId);
  else url.searchParams.delete("case");
  window.history.pushState({ projectFromList: true }, "", url);
}

function ProjectModalRouter() {
  const params = useSearchParams();
  const requested = params.get("project");
  const legacy = requested === "backend" ? "images" : requested === "infra-cloud" ? "r2" : undefined;
  const selectedId = legacy ? "dpre-front" : requested;
  const initialCase = legacy ?? params.get("case") ?? undefined;
  const selected = projects.find(({ id }) => id === selectedId);

  function closeProject() {
    if (window.history.state?.projectFromList) {
      window.history.back();
      return;
    }
    const url = new URL(window.location.href);
    url.searchParams.delete("project");
    url.searchParams.delete("case");
    window.history.replaceState(null, "", url);
  }

  return selected ? <ProjectModal key={selected.id + initialCase} project={selected} initialCase={initialCase} onClose={closeProject} /> : null;
}

export default function ProjectViewer() {
  return <Suspense fallback={null}><ProjectModalRouter /></Suspense>;
}
