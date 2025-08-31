import { Card, CardContent, CardHeader, CardTitle } from "./ui/Card";

const FEATURES = [
  {
    title: "削ぎ落とす設計",
    desc: "最短で伝わる台本と編集。視線誘導は最小、意図は最大。"
  },
  {
    title: "一気通貫",
    desc: "戦略から撮影・編集、KPI運用まで。一本の文脈で成果に直結。"
  },
  {
    title: "定量で検証",
    desc: "登録者・維持率・CTR・CPAを追跡。改善が次の勝ち筋に。"
  }
];

export default function FeatureCards() {
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="text-2xl font-semibold">提供価値</h2>
        <div className="mt-6 grid-auto">
          {FEATURES.map((f) => (
            <Card key={f.title}>
              <CardHeader>
                <CardTitle>{f.title}</CardTitle>
              </CardHeader>
              <CardContent>{f.desc}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
