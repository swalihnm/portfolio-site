import fs from "node:fs";
import path from "node:path";
import {
  certificationsSchema,
  educationSchema,
  experienceSchema,
  profileSchema,
  projectSchema,
  resumeManifestSchema,
  skillsSchema,
  type Project,
  type ResumeEntry,
} from "./schema";

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, "content");

function readJson(file: string): unknown {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function load<T>(name: string, parse: (v: unknown) => T): T {
  const file = path.join(CONTENT, name);
  try {
    return parse(readJson(file));
  } catch (e) {
    throw new Error(`Invalid content file content/${name}: ${e instanceof Error ? e.message : String(e)}`);
  }
}

export const getProfile = () => load("profile.json", (v) => profileSchema.parse(v));
export const getExperience = () => load("experience.json", (v) => experienceSchema.parse(v));
export const getEducation = () => load("education.json", (v) => educationSchema.parse(v));
export const getSkills = () => load("skills.json", (v) => skillsSchema.parse(v));
export const getCertifications = () => load("certifications.json", (v) => certificationsSchema.parse(v));

/** Projects are loaded from content/projects/*.json. Files starting with "_" (templates) are ignored. */
export function getProjects(): Project[] {
  const dir = path.join(CONTENT, "projects");
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".json") && !f.startsWith("_"));
  const projects = files.map((f) => {
    const parsed = projectSchema.safeParse(readJson(path.join(dir, f)));
    if (!parsed.success) {
      throw new Error(`Invalid project file content/projects/${f}: ${parsed.error.message}`);
    }
    if (`${parsed.data.slug}.json` !== f) {
      throw new Error(`content/projects/${f}: file name must match slug "${parsed.data.slug}"`);
    }
    return parsed.data;
  });
  const seen = new Set<string>();
  for (const p of projects) {
    if (seen.has(p.slug)) throw new Error(`Duplicate project slug: ${p.slug}`);
    seen.add(p.slug);
  }
  return projects.sort((a, b) => Number(b.featured) - Number(a.featured) || a.title.localeCompare(b.title));
}

export const getProject = (slug: string) => getProjects().find((p) => p.slug === slug);

export function getRelatedProjects(project: Project, limit = 3): Project[] {
  return getProjects()
    .filter((p) => p.slug !== project.slug)
    .map((p) => ({
      p,
      score:
        p.categories.filter((c) => project.categories.includes(c)).length * 2 +
        p.technologies.filter((t) => project.technologies.includes(t)).length,
    }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p);
}

/** Approved resumes whose PDF actually exists in public/resumes/. */
export function getResumes(): ResumeEntry[] {
  const file = path.join(ROOT, "public", "resumes", "manifest.json");
  if (!fs.existsSync(file)) return [];
  const manifest = resumeManifestSchema.parse(readJson(file));
  return manifest.filter((r) => r.approved && fs.existsSync(path.join(ROOT, "public", "resumes", r.file)));
}
