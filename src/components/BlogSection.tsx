import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";

const POSTS = [
  {
    category: "Offshore",
    title:
      "Advances in Deepwater Subsea Production Systems and Riser Technology",
    description:
      "Exploring the latest innovations in subsea engineering, including next-generation riser designs, subsea processing modules, and enhanced flow assurance strategies for ultra-deepwater developments.",
    date: "April 12, 2025",
    image: "/images/blog-1.jpg",
    alt: "Two engineers in hard hats reviewing plans at an outdoor construction site",
    reverse: false,
  },
  {
    category: "Onshore",
    title:
      "Modular Construction Trends in Onshore LNG and Gas Processing Facilities",
    description:
      "Analyzing how modularization and digital twin technology are revolutionizing onshore facility construction, reducing project schedules, and improving safety outcomes in large-scale energy infrastructure.",
    date: "March 16, 2025",
    image: "/images/blog-2.jpg",
    alt: "Two engineers in hard hats reviewing a blueprint beneath an industrial structure",
    reverse: true,
  },
];

export default function BlogSection() {
  return (
    <section id="blog" className="bg-[#111111] px-6 py-24 lg:px-16">
      <div className="mx-auto max-w-6xl">
        <Reveal className="relative flex flex-wrap items-end justify-between gap-8">
          <div className="relative max-w-xl">
            <span
              aria-hidden
              className="font-heading pointer-events-none absolute -top-10 left-0 select-none text-6xl font-extrabold text-white/5 sm:text-7xl"
            >
              BLOG
            </span>
            <h2 className="font-heading relative text-4xl font-semibold text-white sm:text-5xl">
              Latest Industry News &amp; Insights
            </h2>
            <p className="relative mt-4 text-white/70">
              Perspectives and technical updates from our engineering team.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-orange-600"
          >
            Browse All Blog
            <span aria-hidden>→</span>
          </Link>
        </Reveal>

        <div className="mt-16 flex flex-col gap-16">
          {POSTS.map((post) => (
            <Reveal key={post.title}>
              <div
                className={`flex flex-col gap-10 md:items-center ${
                  post.reverse ? "md:flex-row-reverse" : "md:flex-row"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl md:w-1/2">
                  <Image
                    src={post.image}
                    alt={post.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 50vw, 100vw"
                  />
                </div>

                <div className="md:w-1/2">
                  <span className="text-lg font-medium uppercase tracking-wide text-orange-500">
                    {post.category}
                  </span>
                  <h3 className="font-heading mt-2 text-2xl font-bold leading-snug text-white">
                    {post.title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-white/60">
                    {post.description}
                  </p>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-full">
                      <Image
                        src="/images/avatar-3.jpg"
                        alt="Admin"
                        fill
                        className="object-cover"
                        sizes="32px"
                      />
                    </div>
                    <span className="text-sm text-white/70">By Admin</span>
                    <span className="text-white/30">•</span>
                    <span className="text-sm text-white/50">{post.date}</span>
                  </div>

                  <Link
                    href="/blog"
                    className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-orange-500 hover:bg-orange-500"
                  >
                    Read More
                    <span aria-hidden>→</span>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
