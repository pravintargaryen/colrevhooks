import { useState } from "react";
import { useCrossref } from "./hooks/useCrossref.js";

function PaperSearch() {
  const [query, setQuery] = useState("");
  const { results, loading } = useCrossref(query);

  return (
    <div>
      <h2>Search Research Papers</h2>

      <input
        type="text"
        placeholder="Search papers..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />

      {loading && <p>Loading...</p>}

      <ul>
        {results?.map((paper) => (
          <li key={paper.DOI}>
            <strong>{paper.title?.[0]}</strong>
            <br />
            {paper.author?.map(a => `${a.given} ${a.family}`).join(", ")}
            <br />
            {paper.published?.["date-parts"]?.[0]?.[0]}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default PaperSearch;