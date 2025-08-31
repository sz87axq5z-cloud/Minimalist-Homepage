import Link from "next/link";
import { FOOTER_LINKS, SITE } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-border">
      <div className="container-page py-10 grid gap-8 md:grid-cols-3">
        <div>
          <h4 className="font-semibold">{SITE.COMPANY_NAME}</h4>
          <p className="prose-min mt-2">{SITE.DESCRIPTION}</p>
        </div>
        <div>
          <h5 className="mb-2 font-medium">会社情報</h5>
          <ul className="space-y-1 text-subtle">
            <li>住所: {SITE.ADDRESS}</li>
            <li>電話: {SITE.PHONE}</li>
            <li>メール: <a href={`mailto:${SITE.CONTACT_EMAIL}`} className="underline">{SITE.CONTACT_EMAIL}</a></li>
          </ul>
        </div>
        <div>
          <h5 className="mb-2 font-medium">SNS</h5>
          <ul className="space-y-1 text-subtle">
            <li><a href={SITE.SOCIAL_X} target="_blank" rel="noreferrer">X (Twitter)</a></li>
            <li><a href={SITE.SOCIAL_YOUTUBE} target="_blank" rel="noreferrer">YouTube</a></li>
          </ul>
          <div className="mt-4 flex gap-4">
            {FOOTER_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="text-subtle hover:text-foreground">
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page py-6 text-xs text-subtle">
          © {new Date().getFullYear()} {SITE.COMPANY_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
