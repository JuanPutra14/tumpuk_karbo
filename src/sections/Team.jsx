import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import { TEAM } from "../data/site";
import { getTeamPhoto } from "../utils/assets";

function Avatar({ member }) {
  const photo = getTeamPhoto(member.photo);
  if (photo) {
    return (
      <img
        src={photo}
        alt={member.name}
        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
      />
    );
  }
  // fallback: inisial nama (selama foto belum disediakan)
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-leaf to-pine text-4xl font-extrabold text-cream">
      {initials}
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          eyebrow="Tim Kami"
          title="Orang-Orang di Balik Tumpukan"
          desc="Tim kecil dengan semangat besar. Sapa mereka kalau kamu ketemu di booth kami!"
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: (i % 3) * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-3xl border border-leaf/15 bg-cream shadow-card transition"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <Avatar member={member} />
              </div>
              <div className="p-6">
                <h3 className="font-extrabold text-pine">{member.name}</h3>
                <p className="mt-0.5 text-sm font-bold text-leaf">
                  {member.role}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {member.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
