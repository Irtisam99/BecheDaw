import { useEffect, useState } from "react";
import { api } from "@/lib/api";

type Result<T> = { key: string; data?: T; error?: string };

// Loads data from our Express server when a component appears.
// While new data is loading, the old data stays, so the page does not jump.
export function useApi<T>(path: string) {
  const [result, setResult] = useState<Result<T>>({ key: "" });
  const [version, setVersion] = useState(0);
  const key = `${path} ${version}`;

  useEffect(() => {
    let ignore = false; // true when a newer request has started

    api<T>(path)
      .then((data) => !ignore && setResult({ key, data }))
      .catch((error) => !ignore && setResult({ key, error: error.message }));

    return () => {
      ignore = true;
    };
  }, [path, key]);

  return {
    data: result.data,
    error: result.error,
    isLoading: result.key !== key,
    reload: () => setVersion((old) => old + 1),
  };
}
