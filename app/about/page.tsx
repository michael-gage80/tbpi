import image from "@/public/images/editorial/about.webp";
import { Lead, Block, Action } from "@/components/editorial/Edition";
import { TeamBios } from "@/components/sections/about/TeamBios";

export const metadata = {
  title: "About us",
  description:
    "The story, people and governance of The Black Policy Institute, a non-partisan racial equity think tank in the UK.",
};
export default function About() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            About the <em>Institute.</em>
          </>
        }
        art={{
          image,
          alt: "Two researchers study a street map with orange lines tracing the river.",
        }}
        intro="The Black Policy Institute is a non-partisan think tank bringing Black communities, researchers and policymakers together to advance racial equity in the UK."
      >
        <Action href="#team">Meet the team</Action>
      </Lead>
      <Block title="Our story" id="story">
        <p>
          In 2020, policy professionals, academics and community leaders came
          together around a question. Why were Black communities so often
          missing from the discussions that shaped their lives?
        </p>
        <p>
          We founded The Black Policy Institute to change who helps set the
          research agenda, how evidence is interpreted and whose recommendations
          reach decision-makers.
        </p>
        <p>
          Today, we work with universities, government departments, businesses
          and civil society. Our research ranges from media representation to AI
          governance, and our programmes help young people take part in national
          and international policy debates.
        </p>
      </Block>
      <Block title="Mission and vision" tone="paper" id="mission">
        <p>
          We use research, advocacy and community leadership to change policy
          across the UK. We want a country where race is no barrier to
          opportunity, health, education or justice, and where Black communities
          shape the policies that affect them.
        </p>
        <Action href="/policy-areas" inline>
          Explore our policy areas
        </Action>
      </Block>
      <TeamBios />
      <Block title="Governance" id="governance" tone="paper">
        <p>
          TBPI CIC is a Community Interest Company registered in England and
          Wales, company number 16768346. Our assets are locked for community
          benefit and our activities are subject to the community interest test.
        </p>
        <Action
          href="/publications/TBPI%20Articles%20of%20Association.pdf"
          inline
        >
          Articles of Association (PDF)
        </Action>
      </Block>
    </div>
  );
}
