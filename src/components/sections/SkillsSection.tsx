import { skills } from "@/data/skills";
import Explorer from "./Explorer";

export default function SkillsSection() {
  return <Explorer heading="Skills" entries={skills} />;
}
