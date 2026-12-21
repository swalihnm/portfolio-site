import { z } from "zod";

/** Every content file is validated against these schemas. Unknown keys are rejected to catch typos. */

const url = z.string().url();
const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase-kebab-case");

export const CATEGORIES = [
  "Artificial Intelligence",
  "Agentic AI and LLMs",
  "Machine Learning",
  "Data Science",
  "Natural Language Processing",
  "Data Analytics",
  "Business Analytics",
  "Business Intelligence",
  "Forecasting",
  "Financial Analytics",
  "Optimization",
  "Automation",
  "Knowledge Graphs",
  "Process Improvement",
] as const;
export const categorySchema = z.enum(CATEGORIES);

export const profileSchema = z
  .object({
    name: z.string().min(1),
    headline: z.string().min(1),
    positioning: z.array(z.string()).min(1),
    intro: z.string().min(1),
    location: z.string().min(1),
    availability: z.string().min(1),
    phone: z.string().nullable(),
    email: z.string().email().nullable(),
    linkedin: url.nullable(),
    github: url.nullable(),
    /** Path under /public, e.g. /images/profile.jpg. null = monogram shown. */
    photo: z.string().startsWith("/").nullable(),
    about: z.array(z.string()),
    achievements: z.array(z.object({ label: z.string(), value: z.string(), source: z.string() }).strict()),
  })
  .strict();

export const experienceSchema = z
  .array(
    z
      .object({
        id: slug,
        company: z.string(),
        title: z.string(),
        /** null = not yet supplied; nothing is shown. */
        duration: z.string().nullable(),
        overview: z.string().nullable(),
        focusAreas: z.array(z.string()),
        responsibilities: z.array(z.string()),
        technologies: z.array(z.string()),
        contributions: z.array(z.string()),
        achievements: z.array(z.string()),
        relatedProjects: z.array(slug),
        details: z.string().nullable(),
      })
      .strict(),
  );

export const educationSchema = z
  .array(
    z
      .object({
        degree: z.string(),
        specialization: z.string().nullable(),
        university: z.string().nullable(),
        graduationYear: z.string().nullable(),
        grade: z.string().nullable().default(null),
        projects: z.array(slug),
      })
      .strict(),
  );

export const skillsSchema = z.array(
  z
    .object({
      category: z.string(),
      description: z.string().nullable(),
      items: z.array(z.object({ name: z.string(), projects: z.array(slug).default([]) }).strict()),
    })
    .strict(),
);

export const certificationsSchema = z.array(
  z
    .object({
      name: z.string(),
      issuer: z.string(),
      issued: z.string(),
      credentialUrl: url.nullable(),
      preview: z.string().startsWith("/").nullable(),
    })
    .strict(),
);

export const resumeManifestSchema = z.array(
  z
    .object({
      id: slug,
      label: z.string(),
      /** File name inside public/resumes/ */
      file: z.string().regex(/^[\w.-]+\.pdf$/i),
      /** Must be true for the resume to appear publicly. */
      approved: z.boolean(),
    })
    .strict(),
);

const text = z.string().min(1);

export const projectSchema = z
  .object({
    slug,
    title: text,
    summary: text,
    categories: z.array(categorySchema).min(1),
    /** Omit until verified against your documents. */
    type: z.enum(["professional", "academic", "personal"]).optional(),
    status: z.enum(["completed", "ongoing", "planned"]).optional(),
    featured: z.boolean().default(false),
    /** ISO date or year-month (YYYY or YYYY-MM) used for "newest" sorting. */
    date: z.string().regex(/^\d{4}(-\d{2})?$/).optional(),
    duration: z.string().optional(),
    role: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    /** false = details still need checking against source documents; a notice is shown. */
    verified: z.boolean().default(false),
    overview: z
      .object({
        background: z.string().optional(),
        problem: z.string().optional(),
        context: z.string().optional(),
        challenges: z.string().optional(),
        why: z.string().optional(),
      })
      .strict()
      .optional(),
    objectives: z.array(text).default([]),
    solution: z.string().optional(),
    architecture: z
      .object({
        description: z.string().optional(),
        steps: z.array(z.object({ label: text, detail: z.string().optional() }).strict()).min(2),
      })
      .strict()
      .optional(),
    methodology: z.array(z.object({ stage: text, description: text }).strict()).default([]),
    challengesSolutions: z.array(z.object({ challenge: text, solution: text }).strict()).default([]),
    results: z
      .object({
        summary: z.string().optional(),
        metrics: z
          .array(z.object({ label: text, value: z.number().optional(), display: text, note: z.string().optional() }).strict())
          .default([]),
        /** Optional bar chart; only metrics with a numeric `value` are plotted. */
        chart: z.boolean().default(false),
      })
      .strict()
      .optional(),
    contributions: z
      .object({ mine: z.array(text).default([]), team: z.array(text).default([]) })
      .strict()
      .optional(),
    gallery: z
      .array(
        z
          .object({
            type: z.enum(["image", "video"]).default("image"),
            src: z.string().startsWith("/"),
            alt: text,
            caption: z.string().optional(),
          })
          .strict(),
      )
      .default([]),
    resources: z
      .array(
        z
          .object({
            label: text,
            url,
            kind: z.enum(["github", "demo", "research", "report", "presentation", "docs"]),
          })
          .strict(),
      )
      .default([]),
    limitations: z.array(text).default([]),
    future: z.array(text).default([]),
  })
  .strict();

export type Profile = z.infer<typeof profileSchema>;
export type Experience = z.infer<typeof experienceSchema>[number];
export type Education = z.infer<typeof educationSchema>[number];
export type SkillGroup = z.infer<typeof skillsSchema>[number];
export type Certification = z.infer<typeof certificationsSchema>[number];
export type ResumeEntry = z.infer<typeof resumeManifestSchema>[number];
export type Project = z.infer<typeof projectSchema>;
