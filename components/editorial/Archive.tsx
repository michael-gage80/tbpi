"use client";
import { useState } from "react";
const pastEvents = [
  {
    id: 4,
    title: "COVID Reflection: Where Are We Now?",
    date: "7 Aug 2025",
    location: "The Black Cultural Centre, London",
    type: "in-person",
    summary:
      "An evening of reflection on the pandemic's long tail, what community care taught us and how public institutions must respond to persistent racial inequities in health.",
    href: "https://www.eventbrite.com/e/covid-reflection-where-are-we-now-tickets-1508149909979",
  },
  {
    id: 1,
    title: "From Theory to Practice: Early Years Pedagogy in Action",
    date: "2 Aug 2025",
    location: "The Black Cultural Centre, London",
    type: "in-person",
    summary:
      "An evening with Jamel C Campbell showcasing inclusive early years pedagogy in practice and tools educators can implement immediately.",
    href: "https://www.eventbrite.com/e/from-theory-to-practice-early-years-pedagogy-in-action-tickets-1508162587899",
  },
  {
    id: 2,
    title: "The Future of Diversity, Equity & Inclusion: A Panel Discussion",
    date: "24 Jul 2025",
    location: "The Black Cultural Centre, London",
    type: "in-person",
    summary:
      "Leading changemakers, policymakers and community leaders reimagined what meaningful DEI commitments must look like over the next decade.",
    href: "https://www.eventbrite.com/e/the-future-of-diversity-equity-inclusion-a-panel-discussion-tickets-1474924562069",
  },
  {
    id: 3,
    title: "Misinformation in Digital Africa: Lessons from Kenya and Nigeria",
    date: "25 Oct 2024",
    location: "Online",
    type: "online",
    summary:
      "A roundtable with Kenyan and Nigerian researchers on tackling dangerous narratives online and strengthening community fact-checking initiatives.",
    href: "https://www.eventbrite.com/e/misinformation-in-digital-africa-lessons-from-kenya-and-nigeria-tickets-1043021544517",
  },
];

export function Archive() {
  const [filter, setFilter] = useState("All");
  const matches = pastEvents.filter(
    (e) => filter === "All" || filter.toLowerCase() === e.type,
  );
  return (
    <>
      <div role="group" aria-label="Event format" className="ed-filters">
        {["All", "Online", "In-person"].map((t) => (
          <button
            key={t}
            aria-pressed={filter === t}
            onClick={() => setFilter(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {matches.length} events
      </p>
      {matches.map((event) => (
        <article key={event.id} className="ed-rule">
          <span className="ed-meta">
            {event.date} · {event.location}
          </span>
          <h3>{event.title}</h3>
          <p>{event.summary}</p>
          <a className="ed-link mt-3" href={event.href}>
            View on Eventbrite<span className="sr-only"> — {event.title}</span>
          </a>
        </article>
      ))}
    </>
  );
}
