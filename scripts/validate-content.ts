import { getCertifications, getEducation, getExperience, getProfile, getProjects, getResumes, getSkills } from "../src/lib/content";

try {
  getProfile(); getEducation(); getCertifications(); getResumes();
  const slugs = new Set(getProjects().map((p) => p.slug));
  const bad: string[] = [];
  for (const e of getExperience()) for (const s of e.relatedProjects) if (!slugs.has(s)) bad.push(`experience ${e.id} -> ${s}`);
  for (const g of getSkills()) for (const i of g.items) for (const s of i.projects) if (!slugs.has(s)) bad.push(`skill ${i.name} -> ${s}`);
  for (const e of getEducation()) for (const s of e.projects) if (!slugs.has(s)) bad.push(`education -> ${s}`);
  if (bad.length) throw new Error(`Unknown project slugs referenced:\n  ${bad.join("\n  ")}`);
  console.log(`Content OK: ${slugs.size} projects validated.`);
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
}
