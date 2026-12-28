"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import type { SavedListing } from "@/lib/types";

type Wishlist = {
  savedIds: string[];
  canSave: boolean; // admins have no wishlist
  toggle: (listing: { _id: string; title: string }) => void;
};

const WishlistContext = createContext<Wishlist>({
  savedIds: [],
  canSave: false,
  toggle: () => {},
});

export const useWishlist = () => useContext(WishlistContext);

// Loads the saved listings once. Then every heart on the page knows if it
// must be filled, without asking the server again.
export default function WishlistProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const userId = session?.user.id;
  const isAdmin = session?.user.role === "admin";

  useEffect(() => {
    if (!userId || isAdmin) return;
    api<SavedListing[]>("/users/me/wishlist")
      .then((listings) => setSavedIds(listings.map(({ _id }) => _id)))
      .catch(() => {}); // the page also works with empty hearts
  }, [userId, isAdmin]);

  const add = (id: string) => setSavedIds((old) => [...old, id]);
  const remove = (id: string) =>
    setSavedIds((old) => old.filter((savedId) => savedId !== id));

  const toggle: Wishlist["toggle"] = ({ _id, title }) => {
    if (!userId) {
      const here = window.location.pathname + window.location.search;
      toast("Log in to save things you like");
      router.push(`/login?next=${encodeURIComponent(here)}`);
      return;
    }

    // The heart changes at once. It changes back if the server says no.
    const wasSaved = savedIds.includes(_id);
    const [change, undo] = wasSaved ? [remove, add] : [add, remove];

    change(_id);
    api(`/users/me/wishlist/${_id}`, { method: wasSaved ? "DELETE" : "POST" })
      .then(() =>
        toast.success(wasSaved ? `"${title}" was removed` : `"${title}" is saved`)
      )
      .catch((error) => {
        undo(_id);
        toast.error(error.message);
      });
  };

  return (
    <WishlistContext value={{ savedIds, canSave: !isAdmin, toggle }}>
      {children}
    </WishlistContext>
  );
}
