import { FC } from "react";
import Diamond from "@/templates/diamond";
import Elegant from "@/templates/elegant";
import Classic from "@/templates/classic";

interface PageProps {
  params: {
    slug: string;
    id: string;
  };
  searchParams?: { [key: string]: string | string[] | undefined };
}

const templates: Record<string, FC<{ id: string }>> = {
  diamond: Diamond,
  elegant: Elegant,
  classic: Classic,
};

const Page: FC<PageProps> = ({ params }) => {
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
};

export default Page;