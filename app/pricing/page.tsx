import PricingTable from "@/components/PricingTable";
import Section from "@/components/Section";

export default function Page() {
  return (
    <>
      <Section>
        <div className="container-page">
          <h1 className="text-2xl font-semibold">料金</h1>
          <p className="mt-2 text-subtle">3プラン＋カスタム。目的とKPIに合わせて柔軟に。</p>
        </div>
      </Section>
      <PricingTable />
    </>
  );
}
