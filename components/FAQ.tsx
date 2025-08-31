import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/Accordion";

const FAQS = [
  { q: "制作期間は？", a: "通常2〜4週間。撮影有りや修正回数で前後します。" },
  { q: "撮影なしでも依頼できますか？", a: "可能です。既存素材やリモート収録で対応します。" },
  { q: "編集のみの依頼は？", a: "歓迎します。テンプレとKPIに合わせた最適化を行います。" },
  { q: "権利・使用範囲は？", a: "基本は買い切り。素材の著作権確認とクレジット方針は事前合意します。" },
  { q: "支払い条件は？", a: "月末締め翌月末。スポット制作は着手金50%をお願いしています。" }
];

export default function FAQ() {
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold">FAQ</h2>
        <Accordion className="mt-4">
          {FAQS.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{f.q}</AccordionTrigger>
              <AccordionContent>{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
