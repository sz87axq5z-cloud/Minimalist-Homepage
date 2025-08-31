import Section from "@/components/Section";

export default function Page() {
  return (
    <Section>
      <div className="container-page prose-min space-y-4">
        <h1 className="text-2xl font-semibold">プライバシーポリシー</h1>
        <p>当サイトは、適法かつ公正な手段により個人情報を取得し、利用目的の範囲内で取り扱います。</p>
        <p>取得情報：氏名、メール、相談内容。</p>
        <p>利用目的：お問い合わせ対応、サービスの提供と改善。</p>
        <p>第三者提供：法令による場合を除き、原則行いません。</p>
        <p>安全管理：アクセス制限、暗号化等、適切な措置を講じます。</p>
        <p>開示/訂正/削除：ご本人からの請求に応じます。</p>
        <p>本ポリシーは予告なく改定される場合があります。</p>
      </div>
    </Section>
  );
}
