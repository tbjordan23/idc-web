import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/metadata"
import Hero from "@/components/ui/Hero"
import ScrollReveal from "@/components/ui/ScrollReveal"
import Image from "next/image"
import Link from "next/link"

export const metadata: Metadata = generatePageMetadata({
  title: "Instructional Design Courses",
  description:
    "Explore top-rated online instructional design courses at IDC. Beginner to advanced — interactive, certificate-based, with practical templates and AI tools.",
  path: "/instructional-design-courses",
  ogImage: "/images/diverse-team-working-1.png",
})

const courses = [
  {
    title: "Instructional Design Foundations",
    description:
      "If you've ever wondered whether you're doing it 'right,' this course is for you. ID Foundations gives you the vocabulary, principles, and hands-on practice to design with real confidence from day one, now updated with how to use AI well at every step.",
    href: "/instructional-design-course",
    image: "/course-id-foundations.png",
    imageAlt: "Student working on instructional design course",
    tag: "Foundations",
  },
  {
    title: "Mastering the ADDIE Model",
    description:
      "ADDIE is the framework most experienced designers reach for — and this course shows you exactly how to use it. Walk through every phase with practical examples, templates, and a certificate to show you've done the work.",
    href: "/addie-model-course",
    image: "/course-addie-model.png",
    imageAlt: "Professional learning the ADDIE model",
    tag: "ADDIE",
  },
  {
    title: "AI and Instructional Design",
    description:
      "Curious about AI but not sure where it fits in your work? This course shows you how to use AI with confidence in every phase of ADDIE, with real prompts, example scenarios and hands-on practice, so you can work faster while your judgment stays in charge.",
    href: "/ai-instructional-design-course",
    image: "/course-ai-instructional-design.png",
    imageAlt: "Instructional designer working on a laptop with a storyboard on the desk",
    tag: "AI",
  },
]

const instructorCredentials = [
  "Founder and Owner of Instructional Design Central (IDC)",
  "Adjunct Faculty at Brigham Young University in the Instructional Psychology and Technology Department",
  "Product leader at Adobe",
  "15 years experience designing, developing, and delivering learning experiences and products",
  "Former Head of Learning for two global organizations",
  "Expert trainer, presenter, and consultant",
  "Master of Science (M.S.) in Instructional Technology from Utah State University",
]

const courseTiles = [
  {
    stat: "2,500+",
    label: "Designers Enrolled",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    stat: "Affordable",
    label: "Cost",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    stat: "Certificate",
    label: "Included",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What instructional design courses are available at Instructional Design Central?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Instructional Design Central offers three professional online courses: Instructional Design Foundations, a beginner-friendly course covering core ID principles; Mastering the ADDIE Model, a practical, project-based course for applying the ADDIE framework; and AI and Instructional Design, a hands-on course on using AI in every phase of ADDIE. All three courses include practical templates, AI tools, and professional certifications.",
      },
    },
    {
      "@type": "Question",
      name: "Are the IDC instructional design courses self-paced?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the instructional design courses at Instructional Design Central are self-paced online courses. Learners can complete the material on their own schedule, making them ideal for working professionals and career changers looking to build or advance their instructional design skills.",
      },
    },
    {
      "@type": "Question",
      name: "Do IDC courses come with a certificate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, the Instructional Design Foundations, Mastering the ADDIE Model, and AI and Instructional Design courses each include a professional certificate upon completion. These certificates demonstrate your instructional design knowledge and can be shared on professional profiles such as LinkedIn.",
      },
    },
  ],
}

export default function CoursesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero
        title="Instructional Design Courses and Certificates"
        subtitle="Whether you're just getting started or ready to go deeper — these courses meet you where you are."
      />

      {/* Intro */}
      <section className="mx-auto max-w-4xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-center text-base font-medium leading-relaxed text-copy-muted">
            These courses were built for instructional designers like you — people who care about creating learning that actually works. Whether you&rsquo;re transitioning into the field or leveling up your existing skills, you&rsquo;ll leave with frameworks you can apply immediately, a certificate that reflects your commitment, and the confidence that comes from really knowing your craft.
          </p>
        </ScrollReveal>
      </section>

      {/* Stat tiles */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {courseTiles.map((tile, i) => (
            <ScrollReveal key={tile.label} delay={(i + 1) as 1 | 2 | 3}>
              <div className="flex flex-col items-center rounded-card border border-edge bg-surface p-8 text-center shadow-card">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-glow)] text-accent">
                  {tile.icon}
                </div>
                <p className="text-2xl font-extrabold tracking-tight text-heading">{tile.stat}</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-widest text-copy-muted">{tile.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Course listings */}
      <section className="border-t border-edge">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {courses.map((course, i) => (
            <ScrollReveal key={course.href}>
              <div className={`flex flex-col gap-10 py-16 lg:flex-row lg:items-center lg:gap-16 ${i > 0 ? "border-t border-edge" : ""}`}>
                {/* Image */}
                <div className="w-full shrink-0 overflow-hidden rounded-card lg:w-80">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-card">
                    <Image
                      src={course.image}
                      alt={course.imageAlt}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 320px"
                      onError={undefined}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-glow)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-accent">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                    </svg>
                    {course.tag}
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-heading">
                    {course.title}
                  </h2>
                  <div className="mt-3 h-0.5 w-8 rounded bg-accent opacity-60" />
                  <p className="mt-4 text-base font-medium leading-relaxed text-copy-muted">
                    {course.description}
                  </p>
                  <Link
                    href={course.href}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white btn-shadow hover:bg-accent-hover"
                  >
                    Learn More
                    <svg className="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}

          {/* Bundle option */}
          <ScrollReveal>
            <div className="flex flex-col gap-10 border-t border-edge py-16 lg:flex-row lg:items-center lg:gap-16">
              {/* Icon block in place of a course photo */}
              <div className="w-full shrink-0 lg:w-80">
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-card bg-[var(--accent-glow)]">
                  <svg className="h-20 w-20 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.25}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 11.25v8.25a1.5 1.5 0 01-1.5 1.5H4.5a1.5 1.5 0 01-1.5-1.5v-8.25M12 4.875A2.625 2.625 0 109.375 7.5H12m0-2.625V7.5m0-2.625A2.625 2.625 0 1114.625 7.5H12m0 0V21m-8.625-9.75h18.375c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                  </svg>
                  Best Value
                </span>
                <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-heading">
                  The Complete Instructional Design Starter Kit
                </h2>
                <div className="mt-3 h-0.5 w-8 rounded bg-accent opacity-60" />
                <p className="mt-4 text-base font-medium leading-relaxed text-copy-muted">
                  All three courses above, the 13-template kit, and the AI-augmented ID white paper — bundled together so you get everything you need to start designing learning that works.
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <span className="text-2xl font-extrabold tracking-tight text-heading">$200</span>
                  <span className="text-lg font-extrabold text-copy-muted line-through opacity-50">$360</span>
                  <span className="rounded-full bg-[var(--accent-glow)] px-2.5 py-0.5 text-xs font-bold text-accent">Save $160</span>
                </div>
                <Link
                  href="/bundles/instructional-design-starter-kit"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white btn-shadow hover:bg-accent-hover"
                >
                  Learn More
                  <svg className="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* About the Instructor */}
      <section className="border-t border-edge bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-16">
              {/* Text + inline photo header */}
              <div className="flex-1">
                {/* Photo sits left of the three header lines */}
                <div className="flex items-center gap-5">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-edge shadow-card">
                    <Image
                      src="/travis-jordan.jpg"
                      alt="Travis Jordan, Founder and Owner of Instructional Design Central"
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-accent">Meet Your Teacher</p>
                    <h2
                      className="mt-1 font-extrabold tracking-tight text-heading"
                      style={{ fontSize: "clamp(18px,2.5vw,26px)", letterSpacing: "-0.04rem" }}
                    >
                      About the Instructor
                    </h2>
                    <p className="mt-0.5 text-base font-bold text-copy">Travis Jordan</p>
                  </div>
                </div>
                <div className="mt-4 h-0.5 w-8 rounded bg-accent opacity-60" />
                <p className="mt-5 text-sm font-medium leading-relaxed text-copy-muted">
                  Travis built IDC because he believes instructional designers deserve better support — better tools, better community, and better ways to grow. He brings real-world experience from across the industry, and he designed these courses to be the resource he wished had existed when he was starting out.
                </p>
                <ul className="mt-6 space-y-3">
                  {instructorCredentials.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-glow)]">
                        <svg className="h-3 w-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      </span>
                      <span className="text-sm font-medium leading-relaxed text-copy-muted">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
