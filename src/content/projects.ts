/**
 * Verified projects only. Add an entry here and it appears on /work and the home page,
 * gets its own page and joins the sitemap. Publish only with client permission.
 * Screenshots go in /public/projects/. Swap this array for a CMS query later.
 */
export type Project = {
  slug: string;
  name: string;
  industry: string;
  problem: string;
  solution: string;
  technologies: string[];
  overview: string;
  images: { src: string; alt: string; width: number; height: number }[];
  /** Verified results only. Omit when there is nothing to prove them. */
  outcomes?: string[];
};

export const projects: Project[] = [];
