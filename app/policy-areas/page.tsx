import { areas } from "@/lib/areas";
import { Lead, Block, Endnote } from "@/components/editorial/Edition";
import { Census } from "@/components/editorial/Census";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
export const metadata = { title: "Policy areas" };
export default function PolicyAreas() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Policy <em>areas.</em>
          </>
        }
        intro="From classrooms to courtrooms, we examine how decisions affect Black communities and where policy can change outcomes."
      />
      <Block wide title="Six areas of focus">
        <div className="ed-grid pair">
          {areas.map((a) => (
            <Link
              className="ed-row"
              key={a.slug}
              href={"/policy-areas/" + a.slug}
            >
              <div>
                <h3>{a.title}</h3>
                <p>{a.description}</p>
              </div>
              <ArrowUpRight aria-hidden="true" />
            </Link>
          ))}
        </div>
      </Block>
      <Block tone="ink" id="data" title="England and Wales in the Census">
        <Census />
      </Block>
      <Endnote
        title="Have a policy question?"
        href="/work-with-us"
        label="Work with us"
      />
    </div>
  );
}
