import type { ComponentType } from "react";

export type ImageAsset = {
  src: `/${string}`;
  width: number;
  height: number;
  alt: string;
};

export type DateRange = {
  start: string;
  end?: string;
};

export type MdxLoader = () => Promise<{ default: ComponentType }>;
