"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { publications } from "@/lib/publications";
const filters = {
  type: ["All formats", ...new Set(publications.map((p) => p.type))],
  topic: ["All topics", ...new Set(publications.flatMap((p) => p.topics))],
  year: ["All years", ...new Set(publications.map((p) => p.date))],
};
export function PublicationsGrid() {
  const search = useSearchParams();
  const term = search.get("q") || "";
  function update(key: string, value: string) {
    const params = new URLSearchParams(search.toString());
    if (value) params.set(key, value);
    else params.delete(key);
    window.history.replaceState(
      null,
      "",
      location.pathname +
        (key && params.size ? "?" + params.toString() : "") +
        "#library",
    );
  }
  const results = publications.filter(
    (p) =>
      (!search.get("type") || p.type === search.get("type")) &&
      (!search.get("topic") || p.topics.includes(search.get("topic")!)) &&
      (!search.get("year") || p.date === search.get("year")) &&
      [p.title, p.author, p.abstract, ...p.topics]
        .join(" ")
        .toLowerCase()
        .includes(term.trim().toLowerCase()),
  );
  return (
    <>
      <div className="ed-filters">
        <input
          type="search"
          aria-label="Search by title, keyword or author"
          placeholder="Search by title, keyword or author"
          value={term}
          onChange={(e) => update("q", e.target.value)}
        />
        {Object.entries(filters).map(([key, options]) => (
          <select
            key={key}
            aria-label={"Filter by " + key}
            value={search.get(key) || ""}
            onChange={(e) => update(key, e.target.value)}
          >
            {options.map((opt, i) => (
              <option key={opt} value={i ? opt : ""}>
                {opt}
              </option>
            ))}
          </select>
        ))}
        <button onClick={() => update("", "")}>Clear filters</button>
      </div>
      <p role="status" className="mb-6">
        {results.length
          ? results.length +
            (results.length === 1 ? " publication" : " publications")
          : "No results. Try another keyword or clear the filters."}
      </p>
      {results.map((p) => (
        <Link className="ed-row" key={p.slug} href={"/research/" + p.slug}>
          <div>
            <span className="ed-meta">
              {p.type} · {p.date} · {p.topics.join(" / ")}
            </span>
            <h3>{p.title}</h3>
            <p>{p.author}</p>
          </div>
          <ArrowUpRight aria-hidden="true" />
        </Link>
      ))}
    </>
  );
}
