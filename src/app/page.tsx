import type { Metadata } from "next"
import HomeHero from "@/components/ui/HomeHero"
import Card from "@/components/ui/Card"
import ScrollReveal from "@/components/ui/ScrollReveal"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/metadata"

export const metadata: Metadata = generatePageMetadata({
  title: "Community and Resources | Instructional Design Central",
  description:
    "IDC helps instructional designers stay sharp and create better learning experiences — with online courses, community, and professional resources.",
  path: "",
  ogImage: "/images/home.png",
})

const featuredCourses = [
  {
    title: "Instructional Design Foundations",
    description:
      "Start with confidence. This course gives you the principles, language, and frameworks to step into the field — or strengthen the foundation you already have.",
    href: "/instructional-design-course",
    tag: "Course",
  },
  {
    title: "Mastering the ADDIE Model",
    description:
      "Take the guesswork out of course design. A practical deep-dive into ADDIE — the most trusted framework in the field — with templates and a certificate included.",
    href: "/addie-model-course",
    tag: "Course",
  },
  {
    title: "The Complete Instructional Design Starter Kit",
    description:
      "All three IDC courses, the 13-template kit, and the AI-augmented ID white paper — bundled together to save you $160.",
    href: "/bundles/instructional-design-starter-kit",
    tag: "Bundle & Save",
    ctaLabel: "Buy Bundle",
    ctaVariant: "solid" as const,
  },
]

const featuredResources = [
  {
    title: "Instructional Design Templates",
    description:
      "Skip the blank page. Professionally designed templates you can download and use in your projects right now.",
    href: "/instructionaldesigntemplates",
    tag: "Templates",
    cta: "Download now",
  },
  {
    title: "Instructional Design Blog",
    description:
      "Stay sharp and inspired. Practical articles on ID models, tools, career growth, and the topics that matter most to working instructional designers.",
    href: "/blog",
    tag: "Blog",
    cta: "Read more",
  },
  {
    title: "ChatID: Instructional Design AI",
    description:
      "A free ChatGPT plugin from IDC that actually understands instructional design, built to help you think, write, and design better.",
    href: "/chatid-instructional-design-ai",
    tag: "AI Tool",
    cta: "Start a conversation",
    external: true,
  },
]

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* Courses section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal className="flex items-end justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Courses</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              Instructional Design Online Courses
            </h2>
          </div>
          <Link
            href="/instructional-design-courses"
            className="hidden text-sm font-semibold text-accent hover:text-accent-hover sm:block"
          >
            All courses →
          </Link>
        </ScrollReveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {featuredCourses.map((course, i) => (
            <ScrollReveal key={course.href} delay={(i + 1) as 1 | 2 | 3} className="h-full">
              <Card {...course} variant="course" />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Resources section */}
      <section className="border-y border-edge bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Resources</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              Free Tools &amp; Resources
            </h2>
          </ScrollReveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {featuredResources.map((resource, i) => (
              <ScrollReveal key={resource.href} delay={(i + 1) as 1 | 2 | 3} className="h-full">
                <Card {...resource} variant="resource" />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Community CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-card border border-edge bg-surface-2 p-10 text-center shadow-card">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Community</p>
            <h2
              className="mx-auto mt-3 max-w-xl font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              Join the IDC Community
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base font-medium text-copy-muted">
              You don&rsquo;t have to figure this out alone. IDC connects you with thousands of instructional designers who get it — and genuinely want to see you succeed.
            </p>
            <Link
              href="/instructionaldesigncommunity"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white btn-shadow hover:bg-accent-hover"
            >
              <svg className="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Join for Free
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
