"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";
import { companyLinks, quickLinks } from "@/lib/links";
import { site } from "@/lib/site";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com", icon: FaFacebookF },
  { name: "X", href: "https://x.com", icon: FaXTwitter },
  { name: "Instagram", href: "https://www.instagram.com", icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="mt-24 bg-brand text-brand-foreground [&_a]:outline-marigold">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Newsletter: a big price tag that swings into place */}
        <motion.div
          initial={{ rotate: -1.5 }}
          whileInView={{ rotate: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 120, damping: 6 }}
          className="tag-top relative -translate-y-12 bg-marigold px-6 pt-20 pb-8 text-marigold-foreground [--tag-point:40px] lg:tag-left lg:origin-left lg:py-10 lg:pr-10 lg:pl-28 lg:[--tag-point:56px]"
        >
          {/* The hole in the tag */}
          <span className="absolute top-8 left-1/2 size-6 -translate-x-1/2 rounded-full bg-brand lg:top-1/2 lg:left-14 lg:translate-x-0 lg:-translate-y-1/2" />

          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-heading text-2xl font-bold sm:text-3xl">
                Good finds, once a week
              </h2>
              <p className="mt-1">New listings and price drops in your inbox.</p>
            </div>
            <NewsletterForm />
          </div>
        </motion.div>

        {/* Link columns */}
        <div className="grid gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-brand-foreground/80">
              A community marketplace to buy and sell pre-owned goods, with
              verified sellers and secure payment.
            </p>
            <p lang="bn" className="mt-3 text-lg font-medium text-marigold">
              পুরোনো জিনিস, নতুন ঠিকানা
            </p>
          </div>

          <FooterLinks title="Quick links" links={quickLinks} />
          <FooterLinks title="Company" links={companyLinks} />

          <div>
            <h3 className="font-heading text-lg font-bold">Get in touch</h3>
            <ul className="mt-4 space-y-3 text-brand-foreground/80">
              <li className="flex items-center gap-3">
                <Mail className="size-4 text-marigold" />
                <a href={`mailto:${site.email}`} className="hover:text-marigold">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 text-marigold" />
                {site.phone}
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="size-4 text-marigold" />
                {site.place}
              </li>
            </ul>

            <div className="mt-5 flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.name}
                  whileHover={{ y: -4 }}
                  className="grid size-11 place-items-center rounded-lg bg-brand-foreground/10 transition-colors hover:bg-marigold hover:text-marigold-foreground"
                >
                  <social.icon className="size-4" />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-brand-foreground/15 py-6 text-sm text-brand-foreground/80">
          © {new Date().getFullYear()} Bechedaw.com. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

type FooterLinksProps = {
  title: string;
  links: { name: string; href: string }[];
};

// One column of links. Used twice above.
function FooterLinks({ title, links }: FooterLinksProps) {
  return (
    <div>
      <h3 className="font-heading text-lg font-bold">{title}</h3>
      <ul className="mt-4 space-y-3">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="text-brand-foreground/80 transition-colors hover:text-marigold"
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
