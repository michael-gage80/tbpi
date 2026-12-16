import { Lead, Action, Block } from "@/components/editorial/Edition";
import { areas } from "@/lib/areas";
import { publications } from "@/lib/publications";
const siteMap = [
  {
    label: "Main",
    links: [
      {
        href: "/",
        label: "Home",
        desc: "Our mission, impact and latest work at a glance.",
      },
    ],
  },
  {
    label: "Organisation",
    links: [
      {
        href: "/about",
        label: "About Us",
        desc: "Who we are, our story and what drives our work.",
      },
      { href: "/about#team", label: "Our Team" },
      { href: "/about#governance", label: "Governance" },
      {
        href: "/policy-areas",
        label: "Policy Areas",
        desc: "The domains where we focus our research and advocacy.",
      },
    ],
  },
  {
    label: "Our Work",
    links: [
      {
        href: "/research",
        label: "Research",
        desc: "Publications, reports and evidence-based analysis.",
      },
      {
        href: "/programmes",
        label: "Programmes",
        desc: "Leadership and community programmes we run.",
      },
      {
        href: "/programmes/ypag",
        label: "Young People's Advisory Group (YPAG)",
      },
      {
        href: "/programmes/fglp",
        label: "Future Global Leadership Programme (FGLP)",
      },
    ],
  },
  {
    label: "Engage",
    links: [
      {
        href: "/events",
        label: "Events",
        desc: "Upcoming and past roundtables and convenings.",
      },
      {
        href: "/media",
        label: "Media & Press",
        desc: "Podcasts, press coverage and newsletters.",
      },
      {
        href: "/work-with-us",
        label: "Work With Us",
        desc: "Consultancy, partnerships and ways to collaborate.",
      },
      {
        href: "/contact",
        label: "Contact",
        desc: "Get in touch with the team.",
      },
    ],
  },
  {
    label: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
    ],
  },
];

export default function SiteMap() {
  const groups = [
    ...siteMap,
    {
      label: "Policy areas",
      links: areas.map((a) => ({
        label: a.title,
        href: "/policy-areas/" + a.slug,
      })),
    },
    {
      label: "Publications",
      links: publications.map((p) => ({
        label: p.title,
        href: "/research/" + p.slug,
      })),
    },
    { label: "Staff", links: [{ label: "Staff area", href: "/staff" }] },
  ];
  return (
    <div className="edition">
      <Lead title="Sitemap" />
      <Block title="Explore the Institute" wide>
        <div className="ed-grid">
          {groups.map((group) => (
            <section className="ed-rule" key={group.label}>
              <h3>{group.label}</h3>
              <ul className="mt-4">
                {group.links.map((l) => (
                  <li key={l.href}>
                    <Action href={l.href} inline>
                      {l.label}
                    </Action>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </Block>
    </div>
  );
}
