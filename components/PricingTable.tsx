import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/Card";
import { Button } from "./ui/Button";
import Link from "next/link";

const PLANS = [
  {
    name: "Lite",
    price: "¥100,000〜",
    features: ["台本設計・編集", "月2本", "簡易レポート（月1）"]
  },
  {
    name: "Standard",
    price: "¥300,000〜",
    features: ["戦略/撮影/編集/サムネ", "月4本", "詳細レポート（月2）"]
  },
  {
    name: "Pro",
    price: "¥600,000〜",
    features: ["一気通貫運用/KPI改善", "月8本", "週次レポート/ABテスト"]
  }
];

export default function PricingTable() {
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold">料金プラン</h2>
        <p className="mt-2 text-subtle">まずは相談から。課題に合わせて調整します。</p>
        <div className="mt-6 grid-auto">
          {PLANS.map((p) => (
            <Card key={p.name}>
              <CardHeader>
                <CardTitle>{p.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xl">{p.price}</p>
                <ul className="mt-3 space-y-1 text-subtle">
                  {p.features.map((f) => (
                    <li key={f}>・{f}</li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Link href="/contact" className="w-full">
                  <Button className="w-full">まずは相談</Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
        <p className="mt-4 text-xs text-subtle">カスタム対応可。撮影有無/ロケ/出演者/使用範囲で見積。</p>
      </div>
    </section>
  );
}
