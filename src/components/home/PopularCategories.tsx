import { EmptyMessage } from "@/components/dashboard/Messages";
import LoadError from "@/components/shared/LoadError";
import { Skeleton } from "@/components/ui/skeleton";
import { getPublicData } from "@/lib/public-api";
import type { CategoryWithCount } from "@/lib/types";
import CategorySlider from "./CategorySlider";

export default async function PopularCategories() {
  const categories = await getPublicData<CategoryWithCount[]>(
    "/categories/popular"
  );

  if (!categories) return <LoadError />;
  if (categories.length === 0) {
    return (
      <div className="rounded-xl border bg-card">
        <EmptyMessage
          title="No categories yet"
          text="Electronics, furniture, books and more will show up here soon."
        />
      </div>
    );
  }
  return <CategorySlider categories={categories} />;
}

export function CategoriesSkeleton() {
  return (
    <div
      aria-label="Loading categories"
      className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6"
    >
      {["", "", "max-sm:hidden", "max-lg:hidden", "max-xl:hidden", "max-xl:hidden"].map(
        (hidden, index) => (
          <Skeleton key={index} className={`h-80 ${hidden}`} />
        )
      )}
    </div>
  );
}
