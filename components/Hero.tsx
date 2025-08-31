import Image from "next/image";
import Link from "next/link";
import { SITE } from "@/lib/site";
import { Badge } from "./ui/Badge";
import { Button } from "./ui/Button";

export default function Hero() {
  return (
    <section className="section">
      <div className="container-page grid gap-8 md:grid-cols-2 md:items-center">
        <div>
          <Badge>情報量は減らし、成果は増やす</Badge>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            {SITE.TAGLINE}
          </h1>
          <p className="mt-4 text-subtle">
            {SITE.DESCRIPTION}
          </p>
          <div className="mt-6 flex gap-3">
            <Link href="/contact" aria-label="お問い合わせへ">
              <Button>{SITE.PRIMARY_CTA_TEXT}</Button>
            </Link>
            <Link href="/works" aria-label="実績へ">
              <Button variant="ghost">実績を見る</Button>
            </Link>
          </div>
          <ul className="mt-6 grid grid-cols-3 gap-4 text-xs text-subtle">
            <li>平均再生維持率 +18%</li>
            <li>サムネCTR +2.4pt</li>
            <li>CPA -23%</li>
          </ul>
        </div>
        <div aria-hidden className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
          <Image src="/logo.svg" alt="Minimalist Studio" fill className="object-contain p-6" priority />
        </div>
      </div>
    </section>
  );
}
