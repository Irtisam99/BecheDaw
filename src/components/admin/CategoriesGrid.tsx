"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { EmptyMessage, ErrorMessage } from "@/components/dashboard/Messages";
import Thumb from "@/components/dashboard/Thumb";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { useAction } from "@/hooks/useAction";
import { useApi } from "@/hooks/useApi";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import CategoryDialog from "./CategoryDialog";

const gridClass = "grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4";

export default function CategoriesGrid() {
  const { data, error, reload } = useApi<Category[]>("/categories/all");
  const { run, ask, isBusy, dialog } = useAction(reload);

  // "editing" is empty when a new category is added.
  const [editing, setEditing] = useState<Category>();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formNumber, setFormNumber] = useState(0); // a new number = an empty form

  const openForm = (category?: Category) => {
    setEditing(category);
    setFormNumber(formNumber + 1);
    setIsFormOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-muted-foreground">
          Sellers choose one of these for every listing.
        </p>
        <Button onClick={() => openForm()} className="h-11 gap-2 px-5 text-base">
          <Plus />
          Add category
        </Button>
      </div>

      {error && <ErrorMessage message={error} onRetry={reload} />}

      {!data && !error && (
        <div aria-label="Loading" className={gridClass}>
          {[1, 2, 3, 4].map((card) => (
            <Skeleton key={card} className="h-80" />
          ))}
        </div>
      )}

      {data?.length === 0 && (
        <div className="rounded-xl border bg-card">
          <EmptyMessage
            title="No categories yet"
            text="Add the first one, like Electronics or Furniture."
          />
        </div>
      )}

      <ul className={gridClass}>
        <AnimatePresence>
          {data?.map((category, index) => (
            <motion.li
              key={category._id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3, delay: Math.min(index, 8) * 0.04 }}
              className="group flex flex-col overflow-hidden rounded-xl border bg-card"
            >
              <Thumb
                src={category.image}
                className={cn(
                  "h-40 w-full rounded-none transition duration-300 [&_img]:transition-transform [&_img]:duration-500 group-hover:[&_img]:scale-105",
                  !category.isActive && "grayscale"
                )}
              />
              <div className="flex flex-1 flex-col p-4">
                <h2 className="font-heading text-xl font-bold">{category.name}</h2>
                <p className="mt-1 mb-4 line-clamp-2 text-muted-foreground">
                  {category.description}
                </p>

                <div className="mt-auto flex items-center border-t pt-3">
                  <label className="mr-auto flex cursor-pointer items-center gap-2.5">
                    <Switch
                      checked={category.isActive}
                      disabled={isBusy}
                      onCheckedChange={(isActive) =>
                        run({
                          path: `/categories/${category._id}`,
                          method: "PATCH",
                          body: { isActive },
                          success: isActive
                            ? `${category.name} is visible now`
                            : `${category.name} is hidden now`,
                        })
                      }
                    />
                    {category.isActive ? "Visible" : "Hidden"}
                  </label>
                  <Button
                    variant="ghost"
                    aria-label={`Edit ${category.name}`}
                    onClick={() => openForm(category)}
                    className="size-10"
                  >
                    <Pencil />
                  </Button>
                  <Button
                    variant="ghost"
                    aria-label={`Delete ${category.name}`}
                    onClick={() =>
                      ask({
                        title: `Delete ${category.name}?`,
                        text: "It is deleted for good. A category with listings cannot be deleted.",
                        button: "Delete category",
                        path: `/categories/${category._id}`,
                        method: "DELETE",
                        success: `${category.name} was deleted`,
                      })
                    }
                    className="size-10 hover:text-destructive"
                  >
                    <Trash2 />
                  </Button>
                </div>
              </div>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>

      <CategoryDialog
        key={formNumber}
        category={editing}
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSaved={reload}
      />
      {dialog}
    </div>
  );
}
