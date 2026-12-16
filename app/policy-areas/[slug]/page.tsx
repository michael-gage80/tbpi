import { notFound } from "next/navigation";
import { Lead, Block, Action, Endnote } from "@/components/editorial/Edition";
import { areas } from "@/lib/areas";
import { publications } from "@/lib/publications";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return areas.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const entry = areas.find((item) => item.slug === slug);
  return { title: entry?.title, description: entry?.description };
}
export default async function Topic({ params }: Props) {
  const { slug } = await params;
  const area = areas.find((a) => a.slug === slug);
  if (!area) notFound();
  const related = publications.filter((p) => area.papers.includes(p.slug));
  return (
    <div className="edition">
      <Lead title={area.title} intro={area.description}>
        <Action href="/policy-areas" inline>
          All policy areas
        </Action>
      </Lead>
      <Block title={area.question}>
        <ul className="ed-list">
          {area.focus.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
      </Block>
      <Block
        title={related.length ? "Related research" : "Related discussion"}
        tone="paper"
      >
        {related.length ? (
          related.map((p) => (
            <div className="ed-rule" key={p.slug}>
              <span className="ed-meta">
                {p.type} · {p.date}
              </span>
              <h3>{p.title}</h3>
              <Action inline href={"/research/" + p.slug}>
                Publication details
              </Action>
            </div>
          ))
        ) : (
          <>
            <h3>Reflections on COVID-19 and the Human Cost</h3>
            <p>Listen to Margaret Duku on People, Power &amp; Policy.</p>
            <Action inline href="/media#podcasts">
              Explore the podcast
            </Action>
          </>
        )}
      </Block>
      <Endnote
        title="Discuss this work with us"
        href={
          "/contact?type=research&subject=" + encodeURIComponent(area.title)
        }
        label="Get in touch"
      />
    </div>
  );
}
