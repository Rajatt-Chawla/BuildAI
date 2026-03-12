import Link from "next/link";
import { Cpu, Github, Linkedin, Mail, Twitter } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 pt-16 pb-8 overflow-hidden">
      {/* Decorative top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-gradient-to-r from-transparent via-neon-blue/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-[1px] bg-gradient-to-r from-transparent via-purple-highlight to-transparent blur-sm" />

      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 group">
              <Cpu size={28} className="text-neon-blue" />
              <span className="font-space-grotesk font-bold text-2xl tracking-tight text-white">
                BuildAI Lab
              </span>
            </Link>
            <p className="text-slate-400 max-w-sm text-sm leading-relaxed mt-2">
              Transforming complex challenges into elegant AI solutions. We build prototypes that prove value in days, not months.
            </p>
            <div className="flex items-center gap-4 mt-4">
              <SocialLink href="#" icon={<Twitter size={18} />} />
              <SocialLink href="#" icon={<Github size={18} />} />
              <SocialLink href="#" icon={<Linkedin size={18} />} />
              <SocialLink href="mailto:hello@buildailab.com" icon={<Mail size={18} />} />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 font-space-grotesk tracking-wide">Expertise</h4>
            <ul className="flex flex-col gap-3">
              <FooterLink href="#services">AI Automation</FooterLink>
              <FooterLink href="#services">Predictive Analytics</FooterLink>
              <FooterLink href="#services">Computer Vision</FooterLink>
              <FooterLink href="#services">LLM Integrations</FooterLink>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-6 font-space-grotesk tracking-wide">Company</h4>
            <ul className="flex flex-col gap-3">
              <FooterLink href="#about">About Us</FooterLink>
              <FooterLink href="#work">Case Studies</FooterLink>
              <FooterLink href="#careers">Careers</FooterLink>
              <FooterLink href="#contact">Contact</FooterLink>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} BuildAI Lab. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-slate-500">
            <Link href="#" className="hover:text-slate-300 transition-colors">Privacy</Link>
            <Link href="#" className="hover:text-slate-300 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a
      href={href}
      className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all group"
    >
      <span className="group-hover:scale-110 transition-transform">{icon}</span>
    </a>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-slate-400 hover:text-neon-blue transition-colors flex items-center gap-2 group"
      >
        <span className="w-1 h-1 rounded-full bg-slate-600 group-hover:bg-neon-blue transition-colors" />
        {children}
      </Link>
    </li>
  );
}
