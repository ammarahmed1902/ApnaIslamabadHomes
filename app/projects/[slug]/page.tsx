import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProjectDetails } from "@/components/projects/ProjectDetails";
import { projects } from "@/lib/data";
import { formatPropertyPrice } from "@/lib/format";
import { siteSettings } from "@/lib/site-settings";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) return { title: "Project not found" };

  const startingPrice = project.units.length
    ? Math.min(...project.units.map((unit) => unit.priceFrom))
    : null;
  const description = `${project.shortDescription}${startingPrice ? ` Units from ${formatPropertyPrice(startingPrice)}.` : ""}`;

  return {
    title: `${project.title} — ${project.location}`,
    description,
    alternates: { canonical: `${siteSettings.domain}/projects/${project.slug}` },
    openGraph: {
      title: project.title,
      description,
      images: [{ url: project.image, alt: project.title }],
      type: "website",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const relatedProjects = projects
    .filter((item) => item.id !== project.id && (item.city === project.city || item.status === project.status))
    .slice(0, 3);

  return <ProjectDetails project={project} relatedProjects={relatedProjects} />;
}
