import type { Metadata } from "next";
import { Shapes } from "lucide-react";
import { EmptyMessage } from "@/components/dashboard/Messages";
import PageHeader from "@/components/layout/PageHeader";
import CategoryCard from "@/components/shared/CategoryCard";
import LoadError from "@/components/shared/LoadError";
import Reveal from "@/components/shared/Reveal";
import { getPublicData } from "@/lib/public-api";
import type { CategoryWithCount } from "@/lib/types";

export const metadata: Metadata = {
  title: "Categories | Bechedaw",
  description: "All the kinds of pre-owned goods you can find on Bechedaw.",
};

export default async function CategoriesPage() {
  const categories = await getPublicData<CategoryWithCount[]>("/categories");

  return (
    <>
      <PageHeader
        icon={Shapes}
        title="Every kind of good find"
        text="Choose a category to see what people near you are selling."
      />
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
        {!categories && <LoadError />}
        {categories?.length === 0 && (
          <div className="rounded-xl border bg-card">
            <EmptyMessage
              title="No categories yet"
              text="Electronics, furniture, books and more will show up here soon."
            />
          </div>
        )}
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories?.map((category) => (
            <li key={category._id}>
              <Reveal>
                <CategoryCard
                  category={category}
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 48vw, 95vw"
                />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
