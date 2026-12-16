import { publications } from "@/lib/publications";
import { Lead, Block, Action } from "@/components/editorial/Edition";
import { notFound } from "next/navigation";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return publications.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const entry = publications.find((item) => item.slug === slug);
  return { title: entry?.title, description: entry?.abstract };
}
export default async function Publication({ params }: Props) {
  const { slug } = await params;
  const pub = publications.find((p) => p.slug === slug);
  if (!pub) notFound();
  const pdf = pub.file.endsWith(".pdf");
  return (
    <div className="edition">
      <Lead title={pub.title} intro={pub.author + " · " + pub.date}>
        <div className="ed-actions">
          <a className="ed-action" href={pub.file} download>
            Download {pdf ? "PDF" : "DOCX"}
          </a>
          <Action inline href="/research#library">
            All publications
          </Action>
        </div>
      </Lead>
      <Block title="Overview">
        <span className="ed-meta">
          {pub.type} · {pub.topics.join(" / ")}
        </span>
        <p>{pub.abstract}</p>
        {pdf && (
          <Action inline href={pub.file}>
            Open PDF
          </Action>
        )}
      </Block>
      {pdf && (
        <Block wide title="Read the paper" tone="paper">
          <iframe
            className="ed-document"
            title={pub.title}
            src={pub.file}
            loading="lazy"
          />
        </Block>
      )}
      <Block title="Suggested citation">
        <p>
          {pub.author} ({pub.date}). <i>{pub.title}</i>. The Black Policy
          Institute.
        </p>
      </Block>
    </div>
  );
}
