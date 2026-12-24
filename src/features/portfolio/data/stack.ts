import type { ImageAsset } from "./types";

export type StackTool = {
  name: string;
  href: `https://${string}`;
  logo: { light: ImageAsset; dark: ImageAsset };
};

const tools: readonly [string, string, `https://${string}`][] = [
  ["C", "c", "https://en.cppreference.com/w/c"],
  ["C++", "cplusplus", "https://isocpp.org/"],
  ["Java", "java", "https://dev.java/"],
  ["Python", "python", "https://www.python.org/"],
  ["JavaScript", "javascript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript"],
  ["TypeScript", "typescript", "https://www.typescriptlang.org/"],
  ["HTML5", "html5", "https://developer.mozilla.org/en-US/docs/Web/HTML"],
  ["CSS3", "css3", "https://developer.mozilla.org/en-US/docs/Web/CSS"],
  ["Tailwind CSS", "tailwindcss", "https://tailwindcss.com/"],
  ["React", "react", "https://react.dev/"],
  ["Next.js", "nextdotjs", "https://nextjs.org/"],
  ["Node.js", "nodedotjs", "https://nodejs.org/"],
  ["Express.js", "express", "https://expressjs.com/"],
  ["MongoDB", "mongodb", "https://www.mongodb.com/"],
  ["MySQL", "mysql", "https://www.mysql.com/"],
  ["PostgreSQL", "postgresql", "https://www.postgresql.org/"],
  ["Supabase", "supabase", "https://supabase.com/"],
  ["Mongoose", "mongoose", "https://mongoosejs.com/"],
  ["Prisma", "prisma", "https://www.prisma.io/"],
  ["Vite", "vite", "https://vite.dev/"],
  ["Postman", "postman", "https://www.postman.com/"],
  ["Git", "git", "https://git-scm.com/"],
  ["GitHub", "github", "https://github.com/"],
  ["Docker", "docker", "https://www.docker.com/"],
  ["Vercel", "vercel", "https://vercel.com/"],
  ["Cursor", "cursor", "https://cursor.com/"],
];

export const stack: readonly StackTool[] = tools.map(([name, slug, href]): StackTool => ({
  name,
  href,
  logo: {
    light: { src: `/stack/${slug}-light.svg`, width: 36, height: 36, alt: "" },
    dark: { src: `/stack/${slug}-dark.svg`, width: 36, height: 36, alt: "" },
  },
}));
