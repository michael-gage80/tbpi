import { Lead, Block } from "@/components/editorial/Edition";
import { Enquiry } from "@/components/editorial/Enquiry";
import { reasons } from "@/lib/enquiries";
import Image from "next/image";
const teamContacts = [
  {
    initials: "BC",
    photo: "/images/team/brianchanner.jpeg",
    name: "Brian Channer",
    role: "CEO & Founder",
    email: "brian.channer@theblackpolicyinstitute.org",
  },
  {
    initials: "MG",
    photo: "/images/team/mikegage.jpeg",
    name: "Mike Gage",
    role: "COO",
    email: "michael.gage@theblackpolicyinstitute.org",
  },
  {
    initials: "PO",
    photo: null,
    name: "Press Office",
    role: "Media & Communications",
    email: "press@theblackpolicyinstitute.org",
  },
  {
    initials: "GE",
    photo: null,
    name: "General Enquiries",
    role: "TBPI",
    email: "info@theblackpolicyinstitute.org",
  },
];

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { type, subject } = await searchParams;
  const initial =
    typeof type === "string" && Object.hasOwn(reasons, type) ? type : "general";
  const send = Boolean(
    process.env.RESEND_API_KEY && process.env.TBPI_CONTACT_FROM,
  );
  return (
    <div className="edition">
      <Lead
        title={
          <>
            Get in <em>touch.</em>
          </>
        }
        intro="Tell us about a policy question, a potential partnership or a programme you’re interested in."
      />
      <Block title="Your enquiry">
        <Enquiry
          initial={initial}
          key={initial + String(subject)}
          subject={typeof subject === "string" ? subject.slice(0, 150) : ""}
          send={send}
        />
      </Block>
      <Block id="team" title="Direct contacts" tone="paper">
        {teamContacts.map((c) => (
          <article key={c.email} className="ed-rule flex items-start gap-5">
            {c.photo && (
              <Image
                className="size-14 rounded-full object-cover"
                width={56}
                height={56}
                src={c.photo}
                alt=""
              />
            )}
            <div className="min-w-0">
              <h3>{c.name}</h3>
              <p>{c.role}</p>
              <a className="ed-bare" href={"mailto:" + c.email}>
                {c.email}
              </a>
            </div>
          </article>
        ))}
        <p>TBPI CIC, 61 Bridge Street, Kington, HR5 3DJ, United Kingdom</p>
      </Block>
    </div>
  );
}
