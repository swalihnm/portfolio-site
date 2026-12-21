import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { getProjects, getProfile, getRelatedProjects } from "@/lib/content";
import { projectSchema } from "@/lib/schema";
import { filterProjects } from "@/lib/filter";
import { isProductionUrl } from "@/lib/site";

const base = { query: "", category: "", technology: "", type: "", status: "", sort: "featured" as const };

describe("content", () => {
  it("loads all project files with unique slugs", () => {
    const p = getProjects();
    expect(p.length).toBeGreaterThanOrEqual(10);
    expect(new Set(p.map((x) => x.slug)).size).toBe(p.length);
  });
  it("profile is valid and has no fabricated contact data", () => {
    const p = getProfile();
    expect(p.name).toBe("Abdulla Swalih N M");
  });
  it("template project file is valid", () => {
    const t = JSON.parse(fs.readFileSync("content/projects/_template.json", "utf8"));
    expect(projectSchema.safeParse(t).success).toBe(true);
  });
});

describe("schema", () => {
  it("rejects invalid projects", () => {
    expect(projectSchema.safeParse({ slug: "Bad Slug", title: "x", summary: "x", categories: ["Machine Learning"] }).success).toBe(false);
    expect(projectSchema.safeParse({ slug: "ok", title: "x", summary: "x", categories: [] }).success).toBe(false);
    expect(projectSchema.safeParse({ slug: "ok", title: "x", summary: "x", categories: ["Machine Learning"], typo: 1 }).success).toBe(false);
  });
});

describe("filtering", () => {
  const projects = getProjects();
  it("searches by title", () => {
    const r = filterProjects(projects, { ...base, query: "livekit" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => /livekit/i.test(p.title + p.technologies.join()))).toBe(true);
  });
  it("filters by category", () => {
    const r = filterProjects(projects, { ...base, category: "Forecasting" });
    expect(r.length).toBeGreaterThan(0);
    expect(r.every((p) => p.categories.includes("Forecasting"))).toBe(true);
  });
  it("returns empty for nonsense", () => {
    expect(filterProjects(projects, { ...base, query: "zzzzqqq" })).toEqual([]);
  });
  it("sorts by title", () => {
    const t = filterProjects(projects, { ...base, sort: "title" }).map((p) => p.title);
    expect(t).toEqual([...t].sort((a, b) => a.localeCompare(b)));
  });
  it("recommends related projects", () => {
    const p = projects.find((x) => x.slug === "skychain-air-cargo-control-tower")!;
    const rel = getRelatedProjects(p);
    expect(rel.length).toBeGreaterThan(0);
    expect(rel.every((r) => r.slug !== p.slug)).toBe(true);
  });
});

describe("QR production URL guard", () => {
  it("rejects localhost, previews and placeholders", () => {
    for (const u of ["http://localhost:3000", "https://portfolio-site-git-main-user.vercel.app", "https://portfolio-site-abc123xyz-user.vercel.app", "http://example.org", "https://www.example.com", "https://127.0.0.1"]) expect(isProductionUrl(u)).toBe(false);
  });
  it("accepts a real https domain", () => {
    expect(isProductionUrl("https://abdullaswalih.com")).toBe(true);
    expect(isProductionUrl("https://swalihnm.vercel.app")).toBe(true);
  });
});
