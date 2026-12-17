import image from "@/public/images/editorial/media.webp";
import { Lead, Block, Action, Endnote } from "@/components/editorial/Edition";
import { Podcasts } from "@/components/editorial/Podcasts";
import { CodedOut } from "@/app/coded-out/CodedOut";

const pressHits = [
  {
    outlet: "Islington Tribune",
    headline: "'Black communities feel left out of policy making'",
    date: "Apr 2023",
    href: "https://www.islingtontribune.co.uk/article/black-communities-feel-left-out-of-policy-making",
  },
  {
    outlet: "PoliticsHome — The House",
    headline:
      "Young Black voices must be heard when policies are being developed",
    date: "Dec 2021",
    href: "https://www.politicshome.com/thehouse/article/young-black-voices-must-be-heard-when-policies-are-being-developed",
  },
  {
    outlet: "The House Live",
    headline: "The UK's Black History Month: From Reflection to Change",
    date: "Oct 2021",
    href: "https://bhm.politicshome.com/blog/the-uks-black-history-month-from-reflection-to-change",
  },
];
export default function Media() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Media <em>and press.</em>
          </>
        }
        art={{
          image,
          alt: "A broadcaster speaks into a studio microphone as orange sound waves cross the mixing desk.",
        }}
        intro="Listen to our conversations about race, power and public policy, read coverage of our work or reach our press office."
      >
        <Action href="#podcasts">Listen to the podcasts</Action>
      </Lead>
      <Block title="Podcasts" id="podcasts" wide>
        <Podcasts codedOut={<CodedOut />} />
      </Block>
      <Block title="In the press" id="press" tone="paper">
        {pressHits.map((hit) => (
          <article className="ed-rule" key={hit.href}>
            <span className="ed-meta">
              {hit.outlet} · {hit.date}
            </span>
            <h3>{hit.headline}</h3>
            <Action inline href={hit.href}>
              Read the article
            </Action>
          </article>
        ))}
      </Block>
      <Block title="Watch TBPI">
        <iframe
          title="TBPI video"
          src="https://www.youtube-nocookie.com/embed/486PUMsI90s"
          loading="lazy"
          allowFullScreen
        />
        <Action href="https://www.youtube.com/watch?v=486PUMsI90s" inline>
          Watch on YouTube
        </Action>
      </Block>
      <Endnote
        title="For interviews and comment"
        href="/contact?type=press"
        label="Contact the press office"
      />
    </div>
  );
}
