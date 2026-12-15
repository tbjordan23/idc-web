import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/metadata"
import Image from "next/image"
import ScrollReveal from "@/components/ui/ScrollReveal"
import ShareButtons from "@/components/ui/ShareButtons"
import CoursesBanner from "@/components/ui/CoursesBanner"

export const metadata: Metadata = generatePageMetadata({
  title: "Is Your eLearning Accessible? What to Do Before the April 2027 Deadline",
  description:
    "WCAG 2.1 AA deadlines moved to April 2027 and 2028. Here is where instructional designers and teachers can start making courses accessible now.",
  path: "/post/is-your-elearning-accessible",
  ogImage: "/blog/is-your-elearning-accessible.jpg",
})

const nextSteps = [
  {
    title: "Build a strong foundation",
    description:
      "Instructional Design Foundations covers the core design process that accessible courses are built on, with a certificate.",
    href: "/instructional-design-course",
    label: "Explore the course",
  },
  {
    title: "Compare authoring tools",
    description:
      "See how six popular tools compare, including which ones suit strict accessibility needs.",
    href: "/top-rated-elearning-tools",
    label: "See the tools",
  },
  {
    title: "Join the IDC community free",
    description:
      "Share how your team is preparing for 2027 and learn from other designers doing the same work.",
    href: "/instructionaldesigncommunity",
    label: "Join free",
  },
]

export default function BlogPost() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <div className="flex flex-wrap gap-1.5">
          {["eLearning", "Instructional Design", "Higher Education"].map(t => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-copy-muted">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl">
          Is Your eLearning Accessible? What to Do Before the April 2027 Deadline
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-copy-dim">
          <span className="font-semibold text-copy-muted">Travis Jordan</span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Dec 14, 2026
          </span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            7 min read
          </span>
        </div>
      </ScrollReveal>

      {/* ── Hook / Summary blurb ────────────────────────────────────────────── */}
      <ScrollReveal delay={1}>
        <blockquote className="mt-10 border-l-4 border-accent pl-5">
          <p className="text-lg font-medium leading-relaxed text-copy-muted italic">
            &ldquo;Accessibility isn&rsquo;t a final check you run before launch. It&rsquo;s a design decision you make on the first storyboard.&rdquo;
          </p>
        </blockquote>
      </ScrollReveal>

      {/* ── Featured Image ──────────────────────────────────────────────────── */}
      <ScrollReveal delay={1}>
        <div className="relative mt-10 aspect-video overflow-hidden rounded-card">
          <Image
            src="/blog/is-your-elearning-accessible.jpg"
            alt="A young woman with earbuds follows a video lesson on her laptop at home while holding up her handwritten notes."
            fill
            className="object-cover"
            sizes="(min-width: 768px) 768px, 100vw"
            priority
          />
        </div>
      </ScrollReveal>

      {/* ── Article Body ────────────────────────────────────────────────────── */}
      <ScrollReveal delay={2}>
        <div className="mt-10 space-y-5 text-base leading-relaxed text-copy">

          <p>
            In April, the Department of Justice gave state and local governments another year to make their websites and mobile apps accessible. Under the revised Title II rule, public entities with a total population of 50,000 or more now have until April 26, 2027 to meet WCAG 2.1 Level AA. Smaller public entities and special district governments have until April 26, 2028. According to EDUCAUSE Review, public colleges and universities fall under the DOJ rule, and the Department of Health and Human Services moved its matching Section 504 dates to May 11, 2027 for funding recipients with 15 or more employees.
          </p>

          <p>
            It would be easy to read the extension as permission to wait. I think that would be a mistake. The standard itself did not change, and a year is not much time when you have a catalog of courses, videos and PDFs built before anyone was thinking about screen readers. The good news is that most of the work is ordinary instructional design done with a little more care. Here is where I would start.
          </p>

          {/* Section 1 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">01</span>
              <h2 className="text-xl font-bold text-heading">The Deadline Moved. The Standard Didn&rsquo;t.</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                The interim rules pushed back the dates, but EDUCAUSE notes that both agencies kept the standards from their original final rules. WCAG 2.1 AA is still the target. That matters because every course you build between now and 2027 either adds to the backlog or doesn&rsquo;t.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Know whether you are covered.</strong> If you work for a public university, a community college, a state agency or another public body, ask your accessibility or compliance office how the rule applies to your content. I am not a lawyer, and the rule has details and exceptions worth getting from the source.</li>
                <li><strong>Don&rsquo;t assume you&rsquo;re off the hook if you&rsquo;re not.</strong> Corporate L&amp;D teams and private schools may not be named in this rule, but accessible courses serve more learners, and other laws and client contracts can still apply.</li>
                <li><strong>Use the extra year on purpose.</strong> Treat it as time to fix your highest-traffic courses first, not time to wait and see.</li>
              </ul>
            </div>
          </div>

          {/* Section 2 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">02</span>
              <h2 className="text-xl font-bold text-heading">Start With the Four Principles</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                WCAG can feel overwhelming because it is long and technical. It helps to start with the four principles the W3C uses to organize it. Content should be perceivable, operable, understandable and robust.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Perceivable:</strong> Learners can take in the content, whether they see it, hear it or use a screen reader. That means text alternatives for images and captions for media.</li>
                <li><strong>Operable:</strong> Learners can use every part of the course, including with only a keyboard, and have enough time to read and respond.</li>
                <li><strong>Understandable:</strong> Text is readable, navigation behaves in a predictable way, and learners get help avoiding and fixing mistakes.</li>
                <li><strong>Robust:</strong> The course works with the tools learners already use, including current and future assistive technology.</li>
              </ul>
              <p>
                If you remember nothing else, remember those four words. They give you a quick way to review any screen in a course.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">03</span>
              <h2 className="text-xl font-bold text-heading">Fix the Big Five First</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                You do not need to master every success criterion before you start. In my experience, a handful of issues cause most of the problems learners actually run into.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Alt text that teaches.</strong> Describe what an image means in the lesson, not just what it shows. A decorative image should be marked as decorative so screen readers skip it.</li>
                <li><strong>Captions and transcripts.</strong> Every video needs accurate captions. Auto-generated captions are a starting point, but they need a human edit, especially for technical terms.</li>
                <li><strong>Color contrast.</strong> WCAG 2.1 AA asks for a contrast ratio of at least 4.5:1 for normal text and 3:1 for large text, which the W3C defines as 18 point, or 14 point bold. Never use color alone to show what is correct or required.</li>
                <li><strong>Keyboard access.</strong> Try to complete your own course without a mouse. Drag-and-drop activities, custom sliders and hotspots are where courses most often break.</li>
                <li><strong>Real structure.</strong> Use true headings, lists and tables instead of bold text and spacing. Screen reader users rely on that structure to move through a page.</li>
              </ul>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">04</span>
              <h2 className="text-xl font-bold text-heading">Design It In, Don&rsquo;t Bolt It On</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Accessibility gets expensive when it shows up at the end of a project. Retrofitting captions, rebuilding an interaction or rewriting a scenario after review costs far more than planning for it at the start.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Put it in the storyboard.</strong> Add columns for alt text, captions and keyboard behavior so those decisions are made alongside the content.</li>
                <li><strong>Choose interactions with care.</strong> If an activity can only be completed by dragging, plan an equivalent way to complete it with a keyboard or offer a different format that meets the same objective.</li>
                <li><strong>Write plainly.</strong> Short sentences, clear instructions and consistent labels help learners with cognitive disabilities, and they help everyone else too.</li>
                <li><strong>Test with real people when you can.</strong> Even one session with a learner who uses a screen reader will teach you more than a checklist.</li>
              </ul>
            </div>
          </div>

          {/* Section 5 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">05</span>
              <h2 className="text-xl font-bold text-heading">Check Your Tools and Templates</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Your authoring tool and your templates either make accessibility easy or make it a fight. Before your next project, it is worth checking what they actually produce.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Look at the output, not the marketing.</strong> Some tools put accessibility at the center. Our <Link href="/top-rated-elearning-tools" className="font-semibold text-accent hover:underline">Top Rated eLearning Tools</Link> guide, for example, notes that Adobe Captivate supports accessible output for WCAG 2.1 and Section 508. Whatever you use, test a published course with a keyboard and a screen reader.</li>
                <li><strong>Fix your templates once.</strong> If your course template has low-contrast text or a navigation button that can&rsquo;t be reached by keyboard, every course built from it inherits the problem.</li>
                <li><strong>Don&rsquo;t forget the documents.</strong> PDFs, slide decks and handouts posted alongside a course need tagged headings, alt text and a logical reading order as well.</li>
              </ul>
            </div>
          </div>

          {/* Section 6 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">06</span>
              <h2 className="text-xl font-bold text-heading">Make It Part of How You Work</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                The teams that handle accessibility well don&rsquo;t treat it as a special project. They build it into the same review process they already use for content and quality.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Add it to your quality checklist.</strong> A short set of checks at each review keeps issues from piling up until launch.</li>
                <li><strong>Share the load.</strong> SMEs can help write meaningful alt text, and media teams can own caption accuracy.</li>
                <li><strong>Teachers, this applies to you too.</strong> If you post materials in a learning management system, the same basics of alt text, captions, contrast and headings make your course easier for every student to use.</li>
              </ul>
            </div>
          </div>

          {/* Callout box */}
          <div className="mt-10 rounded-card border border-edge bg-surface-2 p-6">
            <h2 className="text-lg font-bold text-heading">The Bottom Line</h2>
            <div className="mt-3 space-y-3">
              <p>
                The new deadlines give public institutions more time, but they don&rsquo;t change what learners need. Accessible design is good instructional design. It asks us to think clearly about what each image means, what each learner has to do and whether every learner can actually do it. If you start with the four principles, fix the big five and build accessibility into your storyboards and templates, April 2027 becomes a checkpoint rather than a crisis.
              </p>
            </div>
          </div>

          {/* Next steps */}
          <div className="mt-10">
            <h2 className="text-xl font-bold text-heading">Next Steps</h2>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {nextSteps.map((step) => (
                <Link key={step.href} href={step.href} className="group block h-full">
                  <div className="flex h-full flex-col rounded-card border border-edge bg-surface p-5 shadow-card transition-all duration-200 hover:border-edge-hover hover:shadow-card-hover">
                    <h3
                      className="text-sm font-bold text-copy transition-colors group-hover:text-accent"
                      dangerouslySetInnerHTML={{ __html: step.title }}
                    />
                    <div className="mt-2 h-0.5 w-8 rounded bg-accent opacity-60" />
                    <p
                      className="mt-3 flex-1 text-sm leading-relaxed text-copy-muted"
                      dangerouslySetInnerHTML={{ __html: step.description }}
                    />
                    <span className="mt-4 text-xs font-semibold text-accent">{step.label} →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

        </div>
      </ScrollReveal>

      {/* ── Share ───────────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <div className="mt-14 border-t border-edge pt-8">
          <ShareButtons title="Is Your eLearning Accessible? What to Do Before the April 2027 Deadline" />
        </div>
      </ScrollReveal>

      {/* ── Courses promo banner ────────────────────────────────────────────── */}
      <ScrollReveal>
        <CoursesBanner />
      </ScrollReveal>

    </article>
  )
}
