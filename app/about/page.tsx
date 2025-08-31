import Section from "@/components/Section";

export default function Page() {
  return (
    <Section>
      <div className="container-page">
        <h1 className="text-2xl font-semibold">会社紹介</h1>
        <p className="mt-4 text-subtle">
          Minimalist Studio は「削ぎ落とす設計」で情報量を最小化し、成果に直結するYouTubeを作ります。
        </p>
        <div className="mt-8 grid-auto">
          <div className="card p-6">
            <h3 className="font-semibold">思想</h3>
            <p className="mt-2 text-subtle">ムダを削り、意図だけを残す。視聴者の時間価値を最大化。</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold">強み</h3>
            <p className="mt-2 text-subtle">台本/撮影/編集/サムネ/運用を横断。KPIで検証し続けます。</p>
          </div>
          <div className="card p-6">
            <h3 className="font-semibold">チーム</h3>
            <p className="mt-2 text-subtle">少数精鋭の最小構成。スピードと品質を両立。</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
