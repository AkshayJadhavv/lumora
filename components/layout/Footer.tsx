"use client";

import React from "react";
import Link from "next/link";
import {
  NotepadTextDashed,
  Mail,
  Share2,
  Users,
  Code2,
  ArrowUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FooterLink {
  label: string;
  href: string;
}

interface SocialLink {
  icon: React.ReactNode;
  href: string;
  label: string;
}

interface FooterLinkGroup {
  heading: string;
  links: FooterLink[];
}

interface FooterProps {
  brandName?: string;
  brandDescription?: string;
  socialLinks?: SocialLink[];
  linkGroups?: FooterLinkGroup[];
  creatorName?: string;
  className?: string;
}

export const Footer = ({
  brandName = "Lumora",
  brandDescription =
    "We turn bold ideas into impactful brand experiences that inspire audiences and deliver measurable results.",
  socialLinks,
  linkGroups,
  creatorName = "Lumora Team",
  className,
}: FooterProps) => {
  const defaultSocialLinks: SocialLink[] = [
    { icon: <NotepadTextDashed className="w-5 h-5" />, href: "https://twitter.com", label: "Twitter" },
    { icon: <Share2 className="w-5 h-5" />, href: "https://instagram.com", label: "Instagram" },
    { icon: <Users className="w-5 h-5" />, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: <Code2 className="w-5 h-5" />, href: "https://github.com", label: "GitHub" },
    { icon: <Mail className="w-5 h-5" />, href: "mailto:hello@lumora.com", label: "Email" },
  ];

  const defaultLinkGroups: FooterLinkGroup[] = [
    {
      heading: "Explore",
      links: [
        { label: "Work", href: "/work" },
        { label: "Services", href: "/services" },
        { label: "About", href: "/about" },
      ],
    },
    {
      heading: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy" },
        { label: "Terms of Service", href: "/terms" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ];

  const resolvedSocialLinks = socialLinks ?? defaultSocialLinks;
  const resolvedLinkGroups = linkGroups ?? defaultLinkGroups;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={cn("bg-gray-900 text-white relative mt-20", className)}>
      {/* Gradient border top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-600 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
              {brandName}
            </h2>
            <p className="text-gray-400 max-w-md">{brandDescription}</p>
          </div>

          {/* Link groups */}
          {resolvedLinkGroups.map((group, i) => (
            <div key={i}>
              <h3 className="font-semibold mb-4 text-gray-300">{group.heading}</h3>
              <ul className="space-y-2">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Social links */}
        {resolvedSocialLinks.length > 0 && (
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {resolvedSocialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 transition-all duration-300 flex items-center justify-center hover:scale-110 hover:rotate-12"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        )}

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-gray-500 text-sm">Crafted with</span>
            <span className="text-red-500 animate-pulse">❤</span>
            <span className="text-gray-500 text-sm">by {creatorName}</span>
          </div>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
          >
            <span className="text-sm">Back to top</span>
            <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;