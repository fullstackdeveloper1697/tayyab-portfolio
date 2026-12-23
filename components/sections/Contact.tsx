"use client";
import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";
import { Fade, SplitBlur } from "../motion";
import SectionTag from "../SectionTag";
import { IconSend } from "../Icons";

export function Contact() {
  const [sent, setSent] = useState(false);

  // Opens the visitor's email app with the message pre-filled.
  // Swap this for an API route / Formspree / Resend if you want server-side delivery.
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Project enquiry from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="py-10 md:py-[60px] lg:py-[72px]">
      <Fade>
        <SectionTag icon={<IconSend width={12} height={12} />}>Contact</SectionTag>
      </Fade>
      <SplitBlur
        className="h-display t-h4 mt-8 text-white"
        parts={["If you have a general or project enquiry, please drop me an email or fill the form – available now"]}
      />

      <form onSubmit={onSubmit} className="mt-8 md:mt-16">
        <Fade className="grid gap-8">
          <input name="name" required placeholder="Your Name *" className="field" />
          <input name="email" type="email" required placeholder="Email Address *" className="field" />
          <textarea name="message" rows={1} placeholder="Project Description" className="field resize-none" />
        </Fade>
        <Fade className="mt-16 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button type="submit" className="surface inline-flex h-10 items-center rounded-full px-5 text-[14px] font-medium leading-5 text-white transition-opacity hover:opacity-80">
              Send Message
            </button>
            {sent && <span className="text-[13px] text-primary">Opening your email app…</span>}
          </div>
          <a href={`mailto:${profile.email}`} className="text-[20px] leading-7 tracking-[-0.02em] text-white-72 transition-colors hover:text-primary">
            {profile.email}
          </a>
        </Fade>
      </form>
    </section>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="pb-24 pt-10 md:pt-[60px] lg:pb-[72px] lg:pt-[72px]">
      {/* Quote */}
      <Fade>
        <h5 className="t-h5 mb-2 font-serif font-normal text-white-72">
          <span className="text-white-56">“</span> First, solve the problem. Then, write the code. <span className="text-white-56">“</span>
        </h5>
        <p className="text-right font-serif text-[20px] leading-7 text-white-56 md:text-[24px] md:leading-8">John Johnson</p>
      </Fade>

      <div className="my-16 h-px bg-white-6" />

      {/* Big name + logo */}
      <div className="mb-2 flex items-start justify-between gap-3">
        <Fade className="min-w-0">
          <p className="h-display select-none whitespace-nowrap text-[88px] font-medium leading-[110px] tracking-[-0.06em] text-white-72 md:text-[150px] md:leading-[160px]">
            {profile.firstName}
          </p>
        </Fade>
        <Fade
          as="a"
          variant="zoom"
          href="#home"
          aria-label="Back to top"
          className="surface grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full md:h-[68px] md:w-[68px]"
        >
          <span className="font-display text-[10px] font-semibold tracking-tighter2 md:text-[12px]">
            M<span className="text-primary">T</span>ayyab
          </span>
        </Fade>
      </div>

      {/* Copyright + mirrored outline word */}
      <div className="flex items-end justify-between gap-3">
        <Fade className="shrink-0">
          <p className="select-none text-[14px] leading-6 tracking-[-0.005em] text-white-56 md:text-base">
            All rights reserved
            <br />© {new Date().getFullYear()} {profile.firstName} Portfolio
          </p>
        </Fade>
        <Fade className="w-[58%] max-w-[428px]">
          <svg viewBox="0 0 428 162" className="block h-auto w-full -scale-x-100" aria-hidden>
            <text
              x="214"
              y="148"
              textAnchor="middle"
              textLength="420"
              lengthAdjust="spacingAndGlyphs"
              className="font-display"
              style={{ fontSize: 196, fontWeight: 400, letterSpacing: "-0.04em", fill: "none", stroke: "rgb(var(--fg))", strokeWidth: 1 }}
            >
              Folio
            </text>
          </svg>
        </Fade>
      </div>
    </footer>
  );
}
