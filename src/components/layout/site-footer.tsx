import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { Wordmark } from "@/components/layout/wordmark";
import { SocialLinks } from "@/components/ui/social-links";
import { navigation, site } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="overflow-clip border-t border-line bg-deep/80">
      <div className="shell flex flex-col gap-10 pb-8 pt-12 sm:pt-16">
        <div className="flex flex-wrap items-start justify-between gap-8">
          <div>
            <p className="display text-2xl font-semibold">{site.name}</p>
            <p className="mt-2 text-mist">{site.headline}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="grid grid-cols-2 gap-x-10 sm:grid-cols-4">
              {navigation.map(({ id, label }) => (
                <li key={id}>
                  <Link href={`/#${id}`} className="inline-block py-1.5 text-mist transition-colors hover:text-paper">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-mist">
            © {new Date().getFullYear()} {site.name}
          </p>
          <div className="flex items-center gap-2">
            <SocialLinks />
            <a href="#main" className="btn btn-line">
              Back to top
              <ArrowUp size={18} aria-hidden />
            </a>
          </div>
        </div>
        <Wordmark text={site.name} />
      </div>
    </footer>
  );
}
