import type { ImageAsset } from "./types";

export type StackTool = {
  name: string;
  logo: { light: ImageAsset; dark: ImageAsset };
};

const tools = [
  ["React", "react"],
  ["Next.js", "nextdotjs"],
  ["Tailwind CSS", "tailwindcss"],
  ["JavaScript", "javascript"],
  ["TypeScript", "typescript"],
  ["Node.js", "nodedotjs"],
  ["Express.js", "express"],
  ["MongoDB", "mongodb"],
  ["Vite", "vite"],
  ["Git", "git"],
] as const;

export const stack: readonly StackTool[] = tools.map(([name, slug]): StackTool => ({
  name,
  logo: {
    light: { src: `/stack/${slug}-light.svg`, width: 24, height: 24, alt: "" },
    dark: { src: `/stack/${slug}-dark.svg`, width: 24, height: 24, alt: "" },
  },
}));
