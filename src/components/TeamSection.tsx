import Link from "next/link";
import ScrollCarousel from "./ScrollCarousel";
import TeamMemberCard from "./TeamMemberCard";

const TEAM = [
  {
    name: "Jon Line",
    title: "Senior Process Engineer",
    gradient: "bg-gradient-to-br from-orange-300 via-orange-500 to-[#2a1608]",
    image: "/images/team-jon.jpg",
  },
  {
    name: "Justin Carter",
    title: "CEO",
    gradient: "bg-gradient-to-br from-orange-300 via-orange-500 to-[#2a1608]",
    image: "/images/team-justin.jpg",
  },
  {
    name: "Sara Prova",
    title: "Senior Process Engineer",
    gradient: "bg-gradient-to-br from-orange-300 via-orange-500 to-[#2a1608]",
    image: "/images/team-sara.jpg",
  },
  {
    name: "Amara Okafor",
    title: "Subsea Systems Engineer",
    gradient: "bg-gradient-to-br from-orange-300 via-orange-500 to-[#2a1608]",
  },
  {
    name: "Michael Tran",
    title: "Pipeline Integrity Lead",
    gradient: "bg-gradient-to-br from-orange-300 via-orange-500 to-[#2a1608]",
  },
  {
    name: "Priya Nair",
    title: "HSE & Risk Director",
    gradient: "bg-gradient-to-br from-orange-300 via-orange-500 to-[#2a1608]",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="bg-[#111111] px-6 pb-24 pt-[420px] lg:px-16">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="relative max-w-xl">
            <span
              aria-hidden
              className="pointer-events-none absolute -top-10 left-0 select-none font-heading text-6xl font-extrabold text-white/5 sm:text-7xl"
            >
              TEAM
            </span>
            <h2 className="font-heading relative text-4xl font-semibold text-white sm:text-5xl">
              Our Engineering Team
            </h2>
            <p className="relative mt-4 text-white/70">
              We are an oil and gas engineering firm with over 25 years of
              expertise, providing specialized technical resources to global
              energy operators and partners.
            </p>
          </div>

          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            View All Members
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="mt-16">
          <ScrollCarousel variant="dark">
            {TEAM.map((member) => (
              <TeamMemberCard key={member.name} {...member} />
            ))}
          </ScrollCarousel>
        </div>
      </div>
    </section>
  );
}
