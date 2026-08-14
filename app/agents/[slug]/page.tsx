import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { AgentProfile } from "@/components/agents/AgentProfile";
import { agents, properties } from "@/lib/data";
import { siteSettings } from "@/lib/site-settings";

interface AgentPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return agents.map((agent) => ({ slug: agent.slug }));
}

export async function generateMetadata({ params }: AgentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const agent = agents.find((item) => item.slug === slug);

  if (!agent) return { title: "Agent not found" };

  return {
    title: `${agent.name} — ${agent.designation}`,
    description: `${agent.bio} View active Islamabad property listings and specialist areas.`,
    alternates: { canonical: `${siteSettings.domain}/agents/${agent.slug}` },
    openGraph: {
      title: `${agent.name} | ${siteSettings.name}`,
      description: agent.bio,
      images: [{ url: agent.image, alt: agent.name }],
      type: "profile",
    },
  };
}

export default async function AgentPage({ params }: AgentPageProps) {
  const { slug } = await params;
  const agent = agents.find((item) => item.slug === slug);

  if (!agent) notFound();

  const listings = properties.filter(
    (property) => property.agentSlug === agent.slug && property.status === "PUBLISHED",
  );

  return <AgentProfile agent={agent} listings={listings} />;
}
