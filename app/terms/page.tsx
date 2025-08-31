import Section from "@/components/Section";

export default function Page() {
  return (
    <Section>
      <div className="container-page prose-min space-y-4">
        <h1 className="text-2xl font-semibold">利用規約</h1>
        <p>本規約は、Minimalist Studio（以下「当社」）が提供するサービスの利用条件を定めるものです。</p>
        <p>禁止事項：法令違反、公序良俗に反する行為、第三者の権利侵害。</p>
        <p>知的財産：成果物の権利帰属は契約に基づきます。</p>
        <p>免責：不可抗力や外部サービス障害に起因する損害は責任を負いません。</p>
        <p>準拠法：日本法。専属的合意管轄は東京地方裁判所。</p>
      </div>
    </Section>
  );
}
