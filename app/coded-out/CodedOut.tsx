import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Action } from "@/components/editorial/Edition";
import { codedOutCover, episodes, showDescription } from "./episodes";

export function ComingSoon() {
  return (
    <span className="inline-flex rounded-full bg-brand-orange px-3 py-1 text-sm font-semibold text-brand-black">
      Coming soon
    </span>
  );
}

export function EpisodeLinks({ except }: { except?: string }) {
  return (
    <nav aria-label="Coded Out episodes">
      {episodes.map(
        ({ slug, title }, i) =>
          slug !== except && (
            <Link
              key={slug}
              href={`/coded-out/${slug}`}
              className="ed-row episode"
            >
              <span>
                <span className="ed-meta">Episode {i + 1}</span>
                <span className="ed-title">{title}</span>
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
          ),
      )}
    </nav>
  );
}

export function CodedOut() {
  return (
    <>
      <div className="player">
        <Image
          src={codedOutCover}
          alt="Coded Out cover"
          width={360}
          height={360}
        />
        <div>
          <ComingSoon />
          <h3 className="mt-4">Coded Out</h3>
          <p>{showDescription}</p>
          <Action inline href={`/coded-out/${episodes[0].slug}`}>
            Read show notes for episode one
          </Action>
        </div>
      </div>
      <EpisodeLinks />
    </>
  );
}
