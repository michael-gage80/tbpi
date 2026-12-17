import { Lead, Block, Action, Endnote } from "@/components/editorial/Edition";
const services = [
  {
    title: "Research Commissions",
    description:
      "Bespoke, rigorous research tailored to your policy challenge — from scoping to publication-ready reports.",
  },
  {
    title: "Campus Keynotes",
    description:
      "High-impact lectures and fireside conversations for universities and colleges, drawing on sessions with partners like USC to inspire future public leaders.",
  },
  {
    title: "Strategy & Policy Review",
    description:
      "Independent audit of your equality, diversity and inclusion strategies with benchmarking data and prioritised actions for your next phase of delivery.",
  },
  {
    title: "Executive Coaching",
    description:
      "1:1 coaching for senior leaders navigating race equity, inclusive leadership and organisational change.",
  },
  {
    title: "Speaking Engagements",
    description:
      "Keynotes, panel appearances and facilitated workshops from TBPI's expert team at your events.",
  },
  {
    title: "Community Engagement",
    description:
      "Facilitated consultation, co-design processes and participatory research with Black communities.",
  },
];

const clients = [
  {
    title: "Corporates",
    description:
      "FTSE companies, financial institutions and professional services firms seeking substantive DEI progress.",
    examples: "Financial services · Tech · Legal · Media",
  },
  {
    title: "Public Sector",
    description:
      "Government departments, local authorities, NHS trusts and arm's-length bodies driving equitable outcomes.",
    examples: "DLUHC · NHS Trusts · Local authorities · Police",
  },
  {
    title: "NGOs & Charities",
    description:
      "Third sector organisations wanting to embed racial equity into programmes, governance and culture.",
    examples: "Foundations · Housing associations · Arts orgs",
  },
  {
    title: "Education",
    description:
      "Universities, schools and MATs working to decolonise curricula and build inclusive environments.",
    examples: "Russell Group universities · Multi-academy trusts",
  },
];

const steps = [
  {
    num: "01",
    title: "Enquire",
    desc: "Complete our short enquiry form or drop us an email. We respond within 2 working days.",
  },
  {
    num: "02",
    title: "Scoping Call",
    desc: "A 45-minute call to understand your challenge, context and what success looks like for you.",
  },
  {
    num: "03",
    title: "Proposal",
    desc: "We'll send a tailored proposal — scope, approach, timeline and investment — within one week.",
  },
  {
    num: "04",
    title: "Delivery",
    desc: "We deliver with rigour, transparency and community accountability — and measure impact throughout.",
  },
];

const testimonials = [
  {
    quote:
      "Thank you so much for delivering such impactful and thought-provoking sessions. We thoroughly enjoyed having the space to do some self-reflection and many of us created action plans based on the tools and techniques shared, to help us better prepare for future circumstance.",
    name: "Ethnanda Manley-Browne",
    org: "Senior Engagement and Equalities Manager (Tri-Borough), Co-Chair, North West London BAME Staff Network — NW London Integrated Care System",
  },
  {
    quote:
      "This was the best presentation I've participated in for a very long time! It was truly insightful and thought-provoking, offering a powerful exploration of social change and its critical importance.",
    name: "Jasmine Martins",
    org: "Labour Group Support Officer / Race Equality Network Co-Chair",
  },
  {
    quote:
      "The Future Global Leadership Programme opened my eyes to the power of community-led activism and the importance of leadership in shaping our future.",
    name: "Sharif Mussa Mtunia",
    org: "Future Global Leadership Programme Fellow",
  },
];

export default function Work() {
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Work <em>with us.</em>
          </>
        }
        intro="Commission research, review a policy or bring a TBPI speaker to your organisation. We work with public bodies, employers, universities and charities."
        art={1}
      >
        <Action href="/contact?type=commission">Discuss a project</Action>
      </Lead>
      <Block id="services" title="Our services">
        {services.map((service) => (
          <details key={service.title}>
            <summary>{service.title}</summary>
            <p>{service.description}</p>
            <Action
              href={
                "/contact?type=commission&subject=" +
                encodeURIComponent(service.title)
              }
              inline
            >
              Enquire about this service
            </Action>
          </details>
        ))}
      </Block>
      <Block title="Who we work with" tone="paper" wide>
        <div className="ed-grid pair">
          {clients.map((c) => (
            <article className="ed-rule" key={c.title}>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </article>
          ))}
        </div>
      </Block>
      <Block title="How we work" id="process">
        {steps.map((s) => (
          <article key={s.num} className="ed-rule">
            <h3>
              {s.num} / {s.title}
            </h3>
            <p>{s.desc}</p>
          </article>
        ))}
      </Block>
      <Block title="In their words" tone="ink">
        {testimonials.map((t) => (
          <figure className="ed-rule" key={t.name}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <strong>{t.name}</strong>
              {t.org}
            </figcaption>
          </figure>
        ))}
      </Block>
      <Endnote
        title="Tell us about your project"
        href="/contact?type=commission"
        label="Contact the team"
      />
    </div>
  );
}
