import { FeaturedPublication } from "@/components/sections/research/FeaturedPublication";
import { Lead, Action, Endnote } from "@/components/editorial/Edition";
import { PublicationsGrid } from "@/components/sections/research/PublicationsGrid";
import { Suspense } from "react";
export const metadata = {
  title: "Research and publications",
  description:
    "Explore TBPI reports, presentations and white papers on racial equity, technology and public policy.",
};
export default function Research() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Research <em>library.</em>
          </>
        }
        art={0}
        intro="Explore the evidence behind our policy work, from racial equity in British institutions to community responses to misinformation in Africa."
      >
        <div className="ed-actions">
          <Action href="#library">Browse publications</Action>
          <FeaturedPublication />
        </div>
      </Lead>
      <section className="ed-block wide" id="library">
        <h2>Publications</h2>
        <Suspense fallback={<p>Loading publications…</p>}>
          <PublicationsGrid />
        </Suspense>
      </section>
      <Endnote
        title="Commission research"
        href="/contact?type=commission"
        label="Discuss a brief"
      />
    </div>
  );
}
