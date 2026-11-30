import type { IconType } from "react-icons";
import { FaHtml5, FaCss3Alt, FaJava } from "react-icons/fa";
import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiGit,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiMongodb,
  SiCplusplus,
} from "react-icons/si";

// Levels are honest labels. Change a level when you improve, add a skill with one new line.
export type Level = "Comfortable" | "Learning" | "Basics";

export type Skill = { name: string; icon: IconType; level: Level };
export type SkillGroup = { title: string; items: Skill[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", icon: FaHtml5, level: "Comfortable" },
      { name: "CSS", icon: FaCss3Alt, level: "Comfortable" },
      { name: "JavaScript", icon: SiJavascript, level: "Comfortable" },
      { name: "TypeScript", icon: SiTypescript, level: "Comfortable" },
      { name: "React", icon: SiReact, level: "Comfortable" },
      { name: "Tailwind", icon: SiTailwindcss, level: "Comfortable" },
    ],
  },
  {
    title: "Backend and databases",
    items: [
      { name: "Node.js", icon: SiNodedotjs, level: "Learning" },
      { name: "Express", icon: SiExpress, level: "Learning" },
      { name: "PostgreSQL", icon: SiPostgresql, level: "Learning" },
      { name: "MongoDB", icon: SiMongodb, level: "Learning" },
    ],
  },
  {
    title: "Languages and tools",
    items: [
      { name: "C++", icon: SiCplusplus, level: "Basics" },
      { name: "Java", icon: FaJava, level: "Basics" },
      { name: "Git", icon: SiGit, level: "Comfortable" },
    ],
  },
];

export const allSkills: Skill[] = skillGroups.flatMap((group) => group.items);