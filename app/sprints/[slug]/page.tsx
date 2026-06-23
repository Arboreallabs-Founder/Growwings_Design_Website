import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SprintDetail } from "@/components/sprints/SprintDetail";
import { SPRINT_DETAILS } from "@/lib/content";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceLd, breadcrumbLd } from "@/lib/seo";

export function generateStaticParams() {
  return Object.keys(SPRINT_DETAILS).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const sprint = SPRINT_DETAILS[params.slug];
  return {
    title: sprint ? sprint.name : "Sprint",
    description: sprint?.overview,
    alternates: { canonical: `/sprints/${params.slug}` },
  };
}

export default function SprintDetailPage({ params }: { params: { slug: string } }) {
  const sprint = SPRINT_DETAILS[params.slug];
  if (!sprint) notFound();
  return (
    <>
      <JsonLd
        data={[
          serviceLd({
            name: sprint.name,
            serviceType: sprint.name.replace(" Sprint", ""),
            description: sprint.overview,
            path: `/sprints/${sprint.id}`,
            offers: sprint.deliverables,
          }),
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Sprints", path: "/sprints" },
            { name: sprint.name, path: `/sprints/${sprint.id}` },
          ]),
        ]}
      />
      <SprintDetail sprint={sprint} />
    </>
  );
}
