import { FC } from "react";
import Diamond from "@/templates/diamond";
import Elegant from "@/templates/elegant";
import Classic from "@/templates/classic";

type TemplateSlug = "diamond" | "elegant" | "classic";

interface PageProps {
  params: {
    slug: TemplateSlug;
    id: string;
  };
  searchParams?: { [key: string]: string | string[] | undefined };
}

const templates: Record<TemplateSlug, FC<{ id: string }>> = {
  diamond: Diamond,
  elegant: Elegant,
  classic: Classic,
};

export default function Page({ params }: PageProps) {
  const { slug, id } = params;
  const TemplateComponent = templates[slug];

  if (!TemplateComponent) {
    return (
      <div className="text-center mt-20 text-red-600">
        <h2 className="text-2xl font-bold">Template tidak ditemukan</h2>
        <p>Slug: {slug}</p>
      </div>
    );
  }

  return <TemplateComponent id={id} />;
}