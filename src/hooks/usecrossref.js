import { useState, useEffect } from "react";

export function useCrossref(query) {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query) return;

    const fetchWorks = async () => {
      setLoading(true);
      const res = await fetch(
        `https://api.crossref.org/works?rows=10&query=${query}`
      );
      const data = await res.json();
      setResults(data.message.items); // return papers list only
      setLoading(false);
    };

    fetchWorks();
  }, [query]);

  return { results, loading };
}