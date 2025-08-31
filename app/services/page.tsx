import Section from "@/components/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";

const SERVICES = [
  { t: "戦略設計", d: "ターゲット/テーマ/トーンを定義。勝つ企画に集中。" },
  { t: "撮影", d: "テンポと意図を揃えるカメラ/音声/照明。最小構成で最大効率。" },
  { t: "編集", d: "冗長を削り、要点だけ残す。視線誘導は最小。" },
  { t: "サムネ", d: "1秒で伝わるコピーと構図。CTRを検証で積み上げる。" },
  { t: "運用", d: "公開後の初動/最適化/タグ/説明。文脈を保ち続ける。" },
  { t: "分析", d: "維持率/離脱/CTR/登録の動きを追跡。次の仮説に接続。" },
  { t: "内製化支援", d: "ワークフローを最短化。テンプレと教育設計で属人度を低減。" }
];

export default function Page() {
  return (
    <Section>
      <div className="container-page">
        <h1 className="text-2xl font-semibold">サービス</h1>
        <div className="mt-6 grid-auto">
          {SERVICES.map((s) => (
            <Card key={s.t}>
              <CardHeader>
                <CardTitle>{s.t}</CardTitle>
              </CardHeader>
              <CardContent>{s.d}</CardContent>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}
