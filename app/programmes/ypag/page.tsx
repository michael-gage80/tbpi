import { Lead, Block, Endnote } from "@/components/editorial/Edition";
const gains = [
  "Develop practical policy analysis and advocacy skills through hands-on workshops and real briefs",
  "Access mentorship from senior policy professionals and TBPI leadership",
  "Join a powerful network of ambitious young leaders committed to racial equity",
  "Gain a platform to influence national conversations and shape policy recommendations",
];

const eligibility = [
  "Aged 18-28 at the time of application",
  "Based in the United Kingdom",
  "Passionate about racial equity and social justice",
  "Committed to attending regular sessions and contributing to group projects",
];

export default function YPAG() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Young People’s <em>Advisory Group</em>
          </>
        }
        art={1}
        intro="YPAG gives young people across the UK a part in shaping our research and the recommendations we put to policymakers."
      />
      <Block title="What you’ll gain">
        <ul className="ed-list">
          {gains.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
      </Block>
      <Block title="Who can apply" tone="paper" id="eligibility">
        <ul className="ed-list">
          {eligibility.map((g) => (
            <li key={g}>{g}</li>
          ))}
        </ul>
        <p>
          Programme co-leads Diontre Davis and Nadjah Osman can advise on the
          next application window and what to prepare.
        </p>
      </Block>
      <Block title="A member’s experience" tone="ink">
        <figure>
          <blockquote>
            “Being part of the YPAG transformed how I see my role in policy. I
            went from feeling like politics wasn’t for people like me to
            presenting recommendations to parliamentarians.”
          </blockquote>
          <figcaption>YPAG member, 2024–25 cohort</figcaption>
        </figure>
      </Block>
      <Endnote
        title="Interested in joining YPAG?"
        label="Ask about applying"
        href="/contact?type=ypag"
      />
    </div>
  );
}
