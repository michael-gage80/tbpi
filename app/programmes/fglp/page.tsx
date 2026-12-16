import { Lead, Block, Action, Endnote } from "@/components/editorial/Edition";
const stats = [
  { value: "36", label: "Fellows" },
  { value: "3", label: "Days" },
  { value: "15+", label: "Speakers" },
  { value: "12", label: "Countries Represented" },
];

const days = [
  {
    day: "Day 1",
    title: "Foundations",
    description:
      "Geopolitics and global governance, with keynotes from senior diplomats and policy thinkers. Fellows map their leadership landscape and form working groups.",
  },
  {
    day: "Day 2",
    title: "Deep Dives",
    description:
      "Economics, technology and social justice workshops. Fellows engage with live policy simulations and develop cross-border recommendations.",
  },
  {
    day: "Day 3",
    title: "Action & Legacy",
    description:
      "Fellows present policy proposals to a panel of experts, build lasting networks and commit to post-programme action plans.",
  },
];

const alumni = [
  {
    name: "Amara Okafor",
    role: "Policy Advisor, African Union",
    quote:
      "FGLP gave me the confidence and framework to lead on Pan-African trade policy at the continental level.",
  },
  {
    name: "David Mensah",
    role: "Head of Strategy, Tech for Good Foundation",
    quote:
      "The connections I made during those three days have shaped my entire career trajectory.",
  },
  {
    name: "Priya Kaur-Williams",
    role: "Parliamentary Researcher, UK Parliament",
    quote:
      "FGLP doesn't just teach leadership — it creates a community of leaders who hold each other accountable.",
  },
];

export default function FGLP() {
  return (
    <div className="edition">
      <Lead
        art={2}
        title={
          <>
            Future Global <em>Leadership</em> Programme
          </>
        }
        intro="Three days of seminars, policy simulations and peer learning for emerging Black leaders working across borders."
      >
        <Action href="#schedule">Explore the seminar</Action>
      </Lead>
      <section className="ed-block wide" aria-label="Seminar in numbers">
        <div className="ed-figures">
          {stats.map((stat) => (
            <div key={stat.label}>
              <strong>{stat.value}</strong>
              {stat.label}
            </div>
          ))}
        </div>
      </section>
      <Block id="schedule" title="Three days together" tone="paper">
        {days.map((day) => (
          <article className="ed-rule" key={day.day}>
            <span className="ed-meta">{day.day}</span>
            <h3>{day.title}</h3>
            <p>{day.description}</p>
          </article>
        ))}
      </Block>
      <Block title="From our alumni" wide>
        <div className="ed-grid">
          {alumni.map((a) => (
            <figure key={a.name}>
              <blockquote>“{a.quote}”</blockquote>
              <figcaption>
                {a.name}
                <br />
                {a.role}
              </figcaption>
            </figure>
          ))}
        </div>
      </Block>
      <Endnote
        title="Interested in the next cohort?"
        label="Ask about applying"
        href="/contact?type=fglp"
      />
    </div>
  );
}
