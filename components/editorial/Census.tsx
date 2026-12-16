"use client";
import { useState } from "react";
const countries = {
  England: [9.6, 4.2, 3, 81, 2.2],
  Wales: [2.9, 0.9, 1.6, 93.8, 0.9],
};
export function Census() {
  const [place, setPlace] = useState<keyof typeof countries>("England");
  const groups = [
    "Asian, Asian British or Asian Welsh",
    place === "England"
      ? "Black, Black British, Caribbean or African"
      : "Black, Black British, Black Welsh, Caribbean or African",
    "Mixed or multiple ethnic groups",
    "White",
    "Other ethnic groups",
  ];
  return (
    <>
      <p>
        How did residents describe their ethnic group in the 2021 Census? Choose
        a country to see the share of its population in each broad category.
      </p>
      <div
        className="ed-filters mt-6"
        role="group"
        aria-label="Select a country"
      >
        {(["England", "Wales"] as const).map((name) => (
          <button
            key={name}
            aria-pressed={name === place}
            onClick={() => setPlace(name)}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="ed-chart" aria-live="polite" aria-atomic="true">
        <span className="sr-only">{place}, Census 2021</span>
        {countries[place].map((n, i) => (
          <div key={i}>
            <div className="ed-row">
              <span>{groups[i]}</span>
              <strong>{n.toFixed(1)}%</strong>
            </div>
            <div className="bg-white/15">
              <span className="bar" style={{ width: n + "%" }} />
            </div>
          </div>
        ))}
      </div>
      <p className="text-sm">
        Figures are rounded. Source:{" "}
        <a
          className="ed-bare"
          href="https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/ethnicity/bulletins/ethnicgroupenglandandwales/census2021"
        >
          Office for National Statistics, Census 2021, section 4
        </a>
        .
      </p>
    </>
  );
}
