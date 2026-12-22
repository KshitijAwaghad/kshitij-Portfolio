import type { MdxLoader } from "./types";

export type Post = {
  slug: string;
  title: string;
  description: string;
  date: string;
  content: MdxLoader;
};

export const posts: readonly Post[] = [];
