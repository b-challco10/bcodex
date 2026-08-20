export interface Animation {
  id: number;
  slug: string;
  title: string;
  description: string;
  technology: "Canvas" | "Three.js";
  thumbnail: string;
  tags: string[];
  path: string;
  publicUrl: string;
  source: {
    html: string;
    css: string;
    js: string;
  };
}