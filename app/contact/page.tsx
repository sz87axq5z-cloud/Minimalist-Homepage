import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "お問い合わせ"
};

export default function Page() {
  return (
    <Section>
      <div className="container-page grid gap-8 md:grid-cols-2">
        <div>
          <h1 className="text-2xl font-semibold">お問い合わせ</h1>
          <p className="mt-2 text-subtle">
            目的/KPI/想定本数/納期を教えてください。24時間以内にご返信します。
          </p>
          <div className="mt-6 text-sm text-subtle">
            メール: <a href={`mailto:${SITE.CONTACT_EMAIL}`} className="underline">{SITE.CONTACT_EMAIL}</a>
          </div>
        </div>
        <div className="card p-6">
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
