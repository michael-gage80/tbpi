import Image from "next/image";
import { Block, Action } from "@/components/editorial/Edition";
const team = [
  {
    name: "Brian Channer",
    initials: "BC",
    photo: "/images/team/brianchanner.jpeg",
    title: "CEO & Founder",
    bio: "Brian is a policy strategist and community advocate with 15+ years experience in racial equity, public sector reform and civic leadership.",
    linkedin: "https://linkedin.com/in/brianchanner/",
  },
  {
    name: "Mike Gage",
    initials: "MG",
    photo: "/images/team/mikegage.jpeg",
    title: "Chief Operating Officer",
    bio: "Michael oversees TBPI's operational strategy, partnerships and programme delivery, ensuring the organisation's work achieves maximum impact.",
    linkedin: "https://linkedin.com/in/michaelvgage/",
  },
  {
    name: "Valerie Bossman-Quarshie",
    initials: "VB",
    photo: "/images/team/valeriebossmanquarshie.jpeg",
    title: "Co-Founder",
    bio: "Valerie brings extensive experience in governance, public leadership and community advocacy, driving TBPI's strategic direction and organisational growth.",
    linkedin:
      "https://linkedin.com/in/councillor-valerie-owura-ama-wirekvau-bossman-quarshie-66baa560/",
  },
];

export function TeamBios() {
  return (
    <Block id="team" title="Meet the team" wide>
      <div className="ed-grid">
        {team.map((person) => (
          <article key={person.name}>
            <Image
              src={person.photo}
              alt={person.name}
              width={480}
              height={460}
              sizes="(max-width:760px) 90vw,30vw"
            />
            <span className="ed-meta">{person.title}</span>
            <h3>{person.name}</h3>
            <p>{person.bio}</p>
            <Action href={person.linkedin} inline>
              LinkedIn<span className="sr-only"> for {person.name}</span>
            </Action>
          </article>
        ))}
      </div>
    </Block>
  );
}
