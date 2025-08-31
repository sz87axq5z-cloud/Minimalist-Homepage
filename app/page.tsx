import Hero from "@/components/Hero";
import FeatureCards from "@/components/FeatureCards";
import VideoGrid from "@/components/VideoGrid";
import PricingTable from "@/components/PricingTable";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Section from "@/components/Section";
import { SITE } from "@/lib/site";

export default function Page() {
  const orgJSONLD = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE.COMPANY_NAME,
    url: SITE.DOMAIN,
    logo: `${SITE.DOMAIN}/logo.svg`,
    sameAs: [SITE.SOCIAL_X, SITE.SOCIAL_YOUTUBE]
  };

  const webSiteJSONLD = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.COMPANY_NAME,
    url: SITE.DOMAIN
  };

  const localBusinessJSONLD = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE.COMPANY_NAME,
    address: SITE.ADDRESS,
    telephone: SITE.PHONE,
    url: SITE.DOMAIN
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([orgJSONLD, webSiteJSONLD, localBusinessJSONLD]) }}
      />
      <Hero />
      <FeatureCards />
      <Section>
        <div className="container-page">
          <h2 className="text-2xl font-semibold">動画ショーケース</h2>
          <p className="mt-2 text-subtle">APIキーがあれば最新6本を自動取得。なければ選定IDで埋め込み表示。</p>
        </div>
        <div className="mt-6">
          <VideoGrid />
        </div>
      </Section>
      <PricingTable />
      <FAQ />
      <CTA />
    </>
  );
}
