import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/metadata"
import Image from "next/image"
import ScrollReveal from "@/components/ui/ScrollReveal"
import ShareButtons from "@/components/ui/ShareButtons"
import CoursesBanner from "@/components/ui/CoursesBanner"

export const metadata: Metadata = generatePageMetadata({
  title: "How to Review AI-Generated Course Content Before Learners See It",
  description:
    "AI drafts lessons in seconds. Here is a practical review routine for checking accuracy, alignment, learner fit and the quiet problems AI leaves behind.",
  path: "/post/reviewing-ai-generated-course-content",
  ogImage: "/blog/reviewing-ai-generated-course-content.jpg",
})

const nextSteps = [
  {
    title: "Take the AI and Instructional Design course",
    description:
      "Six lessons apply AI to each phase of ADDIE, with hands-on practice drafting and reviewing real design artifacts in ChatID.",
    href: "/ai-instructional-design-course",
    label: "Explore the course",
  },
  {
    title: "Download the AI-Augmented Instructional Design white paper",
    description:
      "A free guide with practical AI workflows for instructional design, from SME interviews to a 30-day adoption plan.",
    href: "/ai-instructional-design-whitepaper",
    label: "Get the white paper",
  },
  {
    title: "Join the IDC community",
    description:
      "Compare notes with other instructional designers on how they review AI-generated content and what has worked for their teams.",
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
          {["AI", "Instructional Design", "eLearning"].map(t => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-copy-muted">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl">
          Is That AI Draft Ready for Your Learners? How to Review AI-Generated Course Content
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-copy-dim">
          <span className="font-semibold text-copy-muted">Travis Jordan</span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Dec 22, 2026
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
            &ldquo;AI can produce a lesson in seconds. Deciding whether that lesson is accurate, aligned and right for your learners is still the work of an instructional designer.&rdquo;
          </p>
        </blockquote>
      </ScrollReveal>

      {/* ── Featured Image ──────────────────────────────────────────────────── */}
      <ScrollReveal delay={1}>
        <div className="relative mt-10 aspect-video overflow-hidden rounded-card">
          <Image
            src="/blog/reviewing-ai-generated-course-content.jpg"
            alt="A designer at a laptop reviews a document as a colleague hands over a clipboard in a bright office."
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
            A year ago, most of the conversation about AI in instructional design was about speed. Could it draft objectives? Could it outline a module, write a quiz or turn a slide deck into a storyboard? The answer turned out to be yes, often surprisingly well. What gets talked about less is the step that comes next. Every one of those drafts still has to be reviewed by someone who understands the learners, the content and the goal, and that review is where most of the real value of an instructional designer now lives.
          </p>

          <p>
            This article lays out a practical review routine you can use on any AI-generated course content, whether it is a single job aid or a full module. It is not about avoiding AI. It is about making sure that what reaches your learners has been checked with the same care you would give anything you wrote yourself.
          </p>

          {/* Section 1 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">01</span>
              <h2 className="text-xl font-bold text-heading">Why Review Has Become the Real Work</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                When drafting took most of a project&rsquo;s time, review happened almost naturally along the way. You wrote a section, reread it, adjusted it and moved on. AI changes that rhythm. A complete draft can appear before you have finished thinking about the problem, and because it reads smoothly, it is easy to assume it is sound.
              </p>
              <p>
                That assumption is the risk. Language models are built to produce text that sounds right, which is not the same as text that is right for a particular audience, policy or performance goal. A fluent paragraph can contain an outdated procedure, an objective that cannot be measured or an example that has nothing to do with your learners&rsquo; jobs.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Speed moves the bottleneck.</strong> If drafting takes minutes, the quality of your project now depends almost entirely on the quality of your review.</li>
                <li><strong>Polish hides problems.</strong> Clean grammar and confident tone make errors harder to spot, not easier, so you have to review on purpose rather than by feel.</li>
                <li><strong>Accountability stays with you.</strong> Your SME, your stakeholders and your learners will hold the course to your standard, not the tool&rsquo;s.</li>
              </ul>
              <p>
                The good news is that a deliberate review routine is faster than it sounds, and it gets faster each time you use it.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">02</span>
              <h2 className="text-xl font-bold text-heading">Check the Facts Before You Check the Flow</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                It is tempting to start by smoothing the wording, because that is what jumps out on a first read. Resist that urge. Editing the prose first can make an inaccurate passage even more convincing, so start with accuracy and save the polish for last.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Verify every claim against a source you trust.</strong> Policies, procedures, product details, dates, figures and regulations should all trace back to your SME, your organization&rsquo;s documents or a reputable published source.</li>
                <li><strong>Treat statistics and citations as unconfirmed until you find them.</strong> If the draft quotes a number or names a study, look it up yourself. If you cannot find it, remove it.</li>
                <li><strong>Flag anything that sounds generic.</strong> Vague advice such as &ldquo;follow best practices&rdquo; often signals that the model did not have real information about your context.</li>
                <li><strong>Send uncertain passages to your SME with specific questions.</strong> Asking &ldquo;Is step three still current?&rdquo; gets a faster and better answer than asking someone to review the whole module again.</li>
              </ul>
              <p>
                This step matters most in compliance, safety and technical training, where a small factual error can have consequences well beyond the course itself.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">03</span>
              <h2 className="text-xl font-bold text-heading">Test Alignment, Not Just Readability</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                A draft can be accurate and still be the wrong lesson. The second pass asks whether the content actually serves the objectives you set during analysis and design.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Map each section to an objective.</strong> If a section does not support a stated objective, cut it or question whether the objective is missing.</li>
                <li><strong>Check that the verbs match.</strong> An objective that asks learners to apply or evaluate needs practice that requires them to apply or evaluate, not a paragraph that explains the idea and a recall question at the end.</li>
                <li><strong>Look at the assessment last and hardest.</strong> AI-generated quiz items often test whether learners remember wording from the lesson rather than whether they can perform. Rewrite items so they reflect real decisions on the job.</li>
                <li><strong>Check the scope.</strong> Models tend to include everything that is loosely related to a topic. Trimming what learners do not need is one of the most valuable edits you can make.</li>
              </ul>
              <p>
                If you used a framework such as <Link href="/addie-model" className="font-semibold text-accent hover:underline">ADDIE</Link> or a design document to plan the course, this is the moment to put the draft side by side with it.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">04</span>
              <h2 className="text-xl font-bold text-heading">Read It as Your Learner Would</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Once the content is accurate and aligned, read it from the point of view of the person who will actually take it. This is where your knowledge of the audience does work that no tool can do on its own.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Check the reading level and the jargon.</strong> A draft aimed at new hires should not assume the vocabulary of a ten-year veteran, and the reverse is just as frustrating.</li>
                <li><strong>Replace placeholder examples with real ones.</strong> Swap generic scenarios for situations your learners will recognize from their own work, with the names of their tools, roles and constraints.</li>
                <li><strong>Look for gaps in the sequence.</strong> AI sometimes skips a step that seems obvious to an expert but is the exact point where a novice gets lost.</li>
                <li><strong>Consider the context of use.</strong> A learner on a phone between tasks needs shorter chunks and clearer headings than someone working through a module at a desk.</li>
              </ul>
              <p>
                If you can, ask one or two real learners to try the draft. A short pilot will surface problems that no amount of solo review will catch.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">05</span>
              <h2 className="text-xl font-bold text-heading">Watch for the Quiet Problems</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Some issues do not show up as errors at all. They sit in the background of a draft and only become visible when you look for them specifically.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Bias and representation.</strong> Check names, roles, images and scenarios for patterns, such as every manager being described the same way or every learner sharing one background.</li>
                <li><strong>Accessibility.</strong> Make sure headings are structured, images have meaningful alt text, color is not the only way information is conveyed and media has captions or transcripts. AI drafts rarely do this well without prompting.</li>
                <li><strong>Tone and voice.</strong> A course should sound like your organization, not like a generic assistant. Read a few passages aloud and adjust anything that feels stiff or overly cheerful.</li>
                <li><strong>Data and intellectual property.</strong> Confirm that nothing confidential was pasted into a public tool and that no generated text or image closely copies someone else&rsquo;s work.</li>
              </ul>
              <p>
                A short checklist of these items, kept beside you as you review, makes it much harder for any of them to slip through.
              </p>
            </div>
          </div>

          {/* Callout box */}
          <div className="mt-10 rounded-card border border-edge bg-surface-2 p-6">
            <h2 className="text-lg font-bold text-heading">The Bottom Line</h2>
            <div className="mt-3 space-y-3">
              <p>
                AI has changed where an instructional designer&rsquo;s time goes, but it has not changed what makes a course good. Accurate content, clear alignment with real performance goals, a design that fits the people taking it and care with the details that affect every learner all still depend on human judgment. The designers who will do best in the next few years are not the ones who generate the most drafts. They are the ones who can look at a draft quickly and know exactly what to keep, what to fix and what to throw away.
              </p>
              <p>
                A simple rhythm helps: let AI draft, make the decisions yourself and always review before anything reaches a learner. Build that habit now, and AI becomes a genuine advantage rather than a new source of risk.
              </p>
            </div>
          </div>

          {/* Next steps */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">06</span>
              <h2 className="text-xl font-bold text-heading">Where to Go From Here</h2>
            </div>
            <p className="mt-4">
              If you want to build a stronger review habit around AI, these resources are a good place to start.
            </p>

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

            <p className="mt-6">
              The tools will keep changing. Good review is what keeps your courses worth taking.
            </p>
          </div>

        </div>
      </ScrollReveal>

      {/* ── Share ───────────────────────────────────────────────────────────── */}
      <ScrollReveal>
        <div className="mt-14 border-t border-edge pt-8">
          <ShareButtons title="Is That AI Draft Ready for Your Learners? How to Review AI-Generated Course Content" />
        </div>
      </ScrollReveal>

      {/* ── Courses promo banner ────────────────────────────────────────────── */}
      <ScrollReveal>
        <CoursesBanner />
      </ScrollReveal>

    </article>
  )
}
