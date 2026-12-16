"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Twitter, Linkedin, Instagram, Youtube, Mail } from "lucide-react";
import { NewsletterForm } from "@/components/NewsletterForm";

const footerLinks = {
  Organisation: [
    { href: "/about", label: "About Us" },
    { href: "/about#team", label: "Our Team" },
    { href: "/about#governance", label: "Governance" },
    { href: "/policy-areas", label: "Policy Areas" },
  ],
  Work: [
    { href: "/research", label: "Research" },
    { href: "/programmes", label: "Programmes" },
    { href: "/programmes/ypag", label: "YPAG" },
    { href: "/programmes/fglp", label: "FGLP" },
  ],
  Engage: [
    { href: "/events", label: "Events" },
    { href: "/media", label: "Media & Press" },
    { href: "/work-with-us", label: "Work With Us" },
    { href: "/contact", label: "Contact" },
    { href: "/staff", label: "Staff" },
  ],
};

const socials = [
  { href: "https://twitter.com/TBPI_CIC", icon: Twitter, label: "Twitter" },
  { href: "https://www.linkedin.com/company/theblackpolicyinstitute", icon: Linkedin, label: "LinkedIn" },
  { href: "https://instagram.com/theblackpolicyinstitute", icon: Instagram, label: "Instagram" },
  { href: "https://www.youtube.com/@TheBlackPolicyInstitute", icon: Youtube, label: "YouTube" },
  { href: "mailto:info@theblackpolicyinstitute.org", icon: Mail, label: "Email" },
];

export function Footer() {
  const pathname = usePathname();
  const showNewsletterBanner = pathname !== "/";

  return (
    <footer className="bg-[#0A0A0A] text-white border-t border-white/10">
      {/* Newsletter Banner */}
      {showNewsletterBanner && (
        <div id="newsletter" className="border-b border-white/10">
          <div className="px-[var(--page-gutter)] py-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="font-heading text-2xl mb-1">Stay Informed</h2>
                <p className="text-white/70 text-sm">
                  Policy analysis, research updates and programme news — straight to your inbox.
                </p>
              </div>
              <NewsletterForm variant="footer" />
            </div>
          </div>
        </div>
      )}

      {/* Main footer */}
      <div className="px-[var(--page-gutter)] py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-full lg:col-span-2">
            <Link href="/" className="flex items-center mb-4 -ml-4">
              <Image
                src="/images/logo/tbpi-white.png"
                alt="The Black Policy Institute"
                width={220}
                height={77}
                className="object-contain"
              />
            </Link>
            <p className="text-white/70 text-sm leading-relaxed max-w-xs">
              A non-partisan racial equity think tank driving evidence-based policy,
              community empowerment and systemic change across the UK.
            </p>
            {/* Socials */}
            <div className="flex gap-2 mt-5 flex-wrap">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="size-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-brand-orange hover:text-brand-black transition-colors"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h2 className="text-xs font-semibold uppercase tracking-widest text-[#E8581A] mb-4">
                {heading}
              </h2>
              <ul className="space-y-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-white/70 hover:text-white text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="px-[var(--page-gutter)] py-4 flex flex-col lg:flex-row justify-between items-start gap-5 text-white/65 text-xs">
          <p className="max-w-3xl leading-relaxed">© {new Date().getFullYear()} TBPI CIC. All rights reserved. TBPI CIC is a Community Interest Company registered in England and Wales (Company No. 16768346), operating under the working name The Black Policy Institute. Registered office: 61 Bridge Street, Kington, HR5 3DJ, United Kingdom.</p>
          <div className="flex gap-4 shrink-0 flex-wrap">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
            <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
