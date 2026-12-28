"use client";

import { useEffect } from "react";

// Shows nothing. It tells our server that one more person opened this listing.
// sessionStorage remembers it, so a refresh does not count again.
export default function ViewCounter({ id }: { id: string }) {
  useEffect(() => {
    const key = `viewed ${id}`;
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, "yes");

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/listings/${id}/view`, {
      method: "POST",
    }).catch(() => {}); // not important enough to show an error
  }, [id]);

  return null;
}
