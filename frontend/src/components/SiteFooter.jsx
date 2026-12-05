import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./ui/BrandIcons";
import { routes, adminRoute } from "../data/nav";
import { site } from "../data/site";

export function SiteFooter() {
  return (
    <footer className="relative z-10 mt-auto overflow-hidden border-t border-hair px-5 pb-8 pt-12 sm:px-8 lg:px-12">
      <div className="pointer-events-none absolute -bottom-20 right-0 hidden select-none font-display text-[20vw] font-semibold leading-none tracking-[-0.1em] text-warm/[0.025] lg:block" aria-hidden="true">
        HB
      </div>

      <div className="relative mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-10 border-b border-hair pb-10 lg:flex-row">
          <div className="max-w-md">
            <p className="mono-label text-accent">{site.brand}</p>
            <p className="mt-5 font-display text-2xl font-semibold tracking-[-0.04em] text-warm">
              Think. Engineer. <span className="serif-accent">Build.</span> Repeat.
            </p>
            <p className="mt-3 max-w-sm text-sm leading-6 text-muted">
              A digital engineering practice built around clarity, systems thinking and work that can be verified.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-2 sm:grid-cols-3">
            <p className="mono-label col-span-full mb-2 text-dim">Index</p>
            {routes.map((route) => (
              <Link key={route.path} to={route.path} className="group flex items-center gap-2 py-1 text-xs text-muted transition-colors hover:text-accent">
                <span className="font-mono text-[9px] text-dim">{route.index}</span>
                <span>{route.label}</span>
                <ArrowUpRight size={10} className="opacity-0 transition-opacity group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim">
              © {new Date().getFullYear()} {site.name} · All systems documented
            </p>
            <Link
              to={adminRoute.path}
              className="font-mono text-[9px] uppercase tracking-[0.16em] text-dim transition-colors hover:text-accent"
            >
              Admin
            </Link>
          </div>
          <div className="flex items-center gap-2">
            <a href={site.links.github} target="_blank" rel="noreferrer noopener" className="grid h-9 w-9 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent" aria-label="GitHub profile">
              <GithubIcon size={14} />
            </a>
            <a href={site.links.linkedin} target="_blank" rel="noreferrer noopener" className="grid h-9 w-9 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent" aria-label="LinkedIn profile">
              <LinkedinIcon size={14} />
            </a>
            <a href={`mailto:${site.email}`} className="grid h-9 w-9 place-items-center border border-hair text-muted transition-colors hover:border-accent/40 hover:text-accent" aria-label="Email">
              <Mail size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
