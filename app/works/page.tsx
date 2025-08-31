import Section from "@/components/Section";
import VideoGrid from "@/components/VideoGrid";

export default function Page() {
  return (
    <>
      <Section>
        <div className="container-page">
          <h1 className="text-2xl font-semibold">制作実績</h1>
          <p className="mt-2 text-subtle">ダミー実績：登録者 +10%, 維持率 +15pt, CTR +2pt。リンクはYouTubeへ。</p>
        </div>
      </Section>
      <Section className="pt-0">
        <VideoGrid />
      </Section>
    </>
  );
}
