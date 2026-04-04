import { useEffect, useState } from "react";

export const useFetch = <T>(
  fetchFunction: () => Promise<T>,
  autoFetch: boolean = true,
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);

      const result = await fetchFunction();
      setData(result);
    } catch (error) {
      if (error instanceof Error) {
        setError(error);
      } else {
        setError("An error occurred");
      }
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setData(null);
    setLoading(false);
    setError(null);
  };

  useEffect(() => {
    if (autoFetch) {
      (async () => await fetchData())();
    }
  }, []);

  return { data, loading, error, refetch: fetchData, reset };
};
