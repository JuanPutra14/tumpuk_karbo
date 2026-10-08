import SectionHeading from "../components/SectionHeading";
import OrgChart from "../components/OrgChart";
import { ORGANIZATION } from "../data/site";

export default function Organization() {
  return (
    <section id="organization" className="py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Struktur Organisasi"
          title="Bagaimana Kami Bekerja"
          desc="Struktur organisasi Tumpuk Karbo dalam mengelola kegiatan bisnis selama Entrepreneur Fair."
        />
        <div className="mt-10">
          <OrgChart data={ORGANIZATION} />
        </div>
      </div>
    </section>
  );
}
