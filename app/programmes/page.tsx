import image from "@/public/images/editorial/programmes.webp";
import { Lead, Block, Action, Endnote } from "@/components/editorial/Edition";
export default function Programmes() {
  return (
    <div className="edition">
      <Lead
        art={{
          image,
          alt: "A young woman addresses a policy roundtable while a fellow participant listens.",
        }}
        title={
          <>
            Our <em>programmes.</em>
          </>
        }
        intro="Young people and emerging leaders work with policy professionals on issues that matter to their communities."
      />
      <Block title="Find a programme" wide>
        <div className="ed-grid pair">
          <article className="ed-rule">
            <span className="ed-meta">YPAG · United Kingdom</span>
            <h3>Young People’s Advisory Group</h3>
            <p>
              For people aged 18–28 living in the UK. Work on real briefs,
              develop recommendations and bring young people’s perspectives to
              national debates.
            </p>
            <Action href="/programmes/ypag" inline>
              Explore YPAG
            </Action>
          </article>
          <article className="ed-rule">
            <span className="ed-meta">FGLP · International</span>
            <h3>Future Global Leadership Programme</h3>
            <p>
              A three-day seminar for 36 fellows. Explore international policy
              with diplomats, researchers and peers from around the world.
            </p>
            <Action href="/programmes/fglp" inline>
              Explore FGLP
            </Action>
          </article>
        </div>
      </Block>
      <Endnote
        title="Questions about taking part?"
        href="/contact?type=programmes"
        label="Ask the team"
      />
    </div>
  );
}
