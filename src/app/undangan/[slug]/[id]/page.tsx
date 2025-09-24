import { FC } from "react";
import Diamond from "@/templates/diamond";
import Elegant from "@/templates/elegant";
import Classic from "@/templates/classic";
import type { Metadata } from 'next';

type PageProps = {
  params: Promise<{
    slug: string;
    id: string;
  }>;
  searchParams?: { [key: string]: string | string[] | undefined };
};

const VALID_TEMPLATES = ['diamond', 'elegant', 'classic'] as const;
type TemplateSlug = typeof VALID_TEMPLATES[number];

const templates: Record<TemplateSlug, FC<{ id: string }>> = {
  diamond: Diamond,
  elegant: Elegant,
  classic: Classic,
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, id } = await params; // ✅ pakai await
  return {
    title: `Undangan ${slug}`,
    description: `Undangan pernikahan ${id}`,
  };
}

export default async function Page({ params }: PageProps) {
  const { slug, id } = await params; // ✅ pakai await

  if (!VALID_TEMPLATES.includes(slug as TemplateSlug)) {
    return (
      <div className="text-center mt-20 text-red-600">
        <h2 className="text-2xl font-bold">Template tidak valid</h2>
        <p>Template {slug} tidak dikenali</p>
      </div>
    );
  }

  const TemplateComponent = templates[slug as TemplateSlug];
  return <TemplateComponent id={id} />;
}

export async function generateStaticParams() {
  return VALID_TEMPLATES.map(slug => ({
    slug,
    id: '1'
  }));
}
