import {
  siCplusplus,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siFlask,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPostman,
  siPython,
  siReact,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import type { Technology, TechnologyWithIcon } from "@/types";

/** Neutral glyphs for entries without a brand mark in the icon set. */
const database = {
  path: "M12 2C7 2 3 3.6 3 5.6v12.8C3 20.4 7 22 12 22s9-1.600 9-3.600V5.600C21 3.600 17 2 12 2Zm0 2c4.200 0 6.800 1.200 6.800 1.700S16.200 7.400 12 7.400 5.200 6.200 5.200 5.700 7.800 4 12 4Zm6.800 14.200c0 .5-2.600 1.700-6.800 1.700s-6.800-1.200-6.800-1.700v-2.500c1.700.8 4.100 1.300 6.800 1.300s5.100-.5 6.800-1.300v2.500Zm0-5.200c0 .5-2.600 1.800-6.800 1.800S5.200 13.500 5.200 13v-2.500c1.700.8 4.100 1.300 6.800 1.300s5.100-.5 6.800-1.300V13Z",
  hex: "7FA6C9",
};
const editor = {
  path: "M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm1 5v11h16V8H4Zm5.3 2.3 1.4 1.4-1.8 1.8 1.8 1.8-1.4 1.4-3.2-3.2 3.2-3.2Zm5.4 0 3.2 3.2-3.2 3.2-1.4-1.4 1.8-1.8-1.8-1.8 1.4-1.4Z",
  hex: "3C99D4",
};

const icons: Record<string, { path: string; hex: string }> = {
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  javascript: siJavascript,
  html: siHtml5,
  css: siCss,
  tailwind: siTailwindcss,
  nodejs: siNodedotjs,
  express: siExpress,
  python: siPython,
  flask: siFlask,
  cpp: siCplusplus,
  java: siOpenjdk,
  mysql: siMysql,
  sql: database,
  mongodb: siMongodb,
  git: siGit,
  github: siGithub,
  vscode: editor,
  postman: siPostman,
  docker: siDocker,
  figma: siFigma,
};

/** Brands whose official colour is too dark for this background. */
const lightened: Record<string, string> = {
  nextjs: "#ffffff",
  express: "#ffffff",
  github: "#ffffff",
  css: "#a27bd6",
  java: "#e58a3a",
  mysql: "#8fb8d6",
  cpp: "#4f9ad6",
  python: "#5b9bd0",
};

/** Runs on the server, so only the needed icon paths reach the browser. */
export function withIcons(technologies: Technology[]): TechnologyWithIcon[] {
  return technologies.map((tech) => ({
    ...tech,
    path: icons[tech.id].path,
    color: lightened[tech.id] ?? `#${icons[tech.id].hex}`,
  }));
}
