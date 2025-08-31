import Link from "next/link";
import { Button } from "./ui/Button";
import { SITE } from "@/lib/site";

export default function CTA() {
  return (
    <section className="section">
      <div className="container-page card p-8 text-center">
        <h3 className="text-xl font-semibold">まずは現状とゴールを共有ください。</h3>
        <p className="mt-2 text-subtle">削ぎ落とす設計で、ムダなく成果へ。</p>
        <div className="mt-5">
          <Link href="/contact">
            <Button>{SITE.PRIMARY_CTA_TEXT}</Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
