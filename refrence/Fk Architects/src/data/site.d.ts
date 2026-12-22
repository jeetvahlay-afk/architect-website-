export interface StudioProject {
  slug: string;
  [key: string]: unknown;
}
export function getProject(slug: string): StudioProject | undefined;