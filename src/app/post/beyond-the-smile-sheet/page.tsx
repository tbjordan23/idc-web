import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/metadata"
import Image from "next/image"
import ScrollReveal from "@/components/ui/ScrollReveal"
import ShareButtons from "@/components/ui/ShareButtons"
import CoursesBanner from "@/components/ui/CoursesBanner"

export const metadata: Metadata = generatePageMetadata({
  title: "Beyond the Smile Sheet: How to Prove Your Training Actually Worked",
  description:
    "Completion rates and smile sheets don't prove impact. How to define results first, build evidence into your design, and show training worked.",
  path: "/post/beyond-the-smile-sheet",
  ogImage: "/blog/beyond-the-smile-sheet.jpg",
})

const nextSteps = [
  {
    title: "Master the ADDIE Model",
    description:
      "The Evaluation phase walks through applying Kirkpatrick&rsquo;s four levels, designing summative assessments and using the data to revise.",
    href: "/addie-model-course",
    label: "Explore the course",
  },
  {
    title: "Start with a real needs analysis",
    description:
      "The five focus areas, data-gathering methods and how to tell whether training is the right solution.",
    href: "/needs-analysis",
    label: "Read the guide",
  },
  {
    title: "Join the IDC community free",
    description:
      "Compare notes on evaluation with 45,000+ instructional designers.",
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
          {["L&D", "Instructional Design", "ID Models"].map(t => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-copy-muted">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl">
          Beyond the Smile Sheet: How to Prove Your Training Actually Worked
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-copy-dim">
          <span className="font-semibold text-copy-muted">Travis Jordan</span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Dec 1, 2026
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
            &ldquo;A 4.6 out of 5 tells you people liked the session. It does not tell you anyone does anything differently on Monday.&rdquo;
          </p>
        </blockquote>
      </ScrollReveal>

      {/* ── Featured Image ──────────────────────────────────────────────────── */}
      <ScrollReveal delay={1}>
        <div className="relative mt-10 aspect-video overflow-hidden rounded-card">
          <Image
            src="/blog/beyond-the-smile-sheet.jpg"
            alt="Two colleagues review charts on a laptop while discussing results"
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
            It is the end of the year. Budgets for 2027 are being set, and someone in finance is asking what all that training actually did. For a lot of L&amp;D teams, the honest answer is a stack of satisfaction surveys and a completion report.
          </p>

          <p>
            That is not evidence of impact. It is evidence of attendance.
          </p>

          <p>
            The fix is not a better survey at the end. Measurement is a design decision, and it has to be made before you build. Here is how to design for evidence from day one.
          </p>

          {/* Section 1 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">01</span>
              <h2 className="text-xl font-bold text-heading">Why Completion and Satisfaction Aren&rsquo;t Enough</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Most L&amp;D reporting stops at the easiest numbers to collect. Will Thalheimer&rsquo;s Learning-Transfer Evaluation Model (LTEM) puts those numbers where they belong: attendance, activity and learner perception sit at the bottom of its eight tiers, well below the tiers that show real competence and transfer.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Completion measures exposure.</strong> It tells you someone clicked through. It says nothing about what they can do.</li>
                <li><strong>Satisfaction measures comfort.</strong> Learners can enjoy a session that changes nothing, and dislike one that changes a lot.</li>
                <li><strong>Knowledge checks measure recall.</strong> Understanding a topic does not guarantee someone can apply it under real conditions.</li>
              </ul>
              <p>
                &ldquo;Liked it&rdquo; is not &ldquo;learned it.&rdquo; And &ldquo;learned it&rdquo; is not &ldquo;uses it.&rdquo;
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">02</span>
              <h2 className="text-xl font-bold text-heading">Start at the End: Define Results Before You Design</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Kirkpatrick Partners is direct about this: &ldquo;it is critical to start with Level 4: Results.&rdquo; Before you write an objective, you need to know what the organization expects to be different.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Name the business outcome.</strong> Fewer errors, faster ramp-up for new hires, fewer escalations, higher first-call resolution. Something the business already tracks.</li>
                <li><strong>Name the critical behaviors.</strong> What do people need to do differently on the job to move that number? Be specific enough that a manager could observe it.</li>
                <li><strong>Then decide what people need to learn.</strong> Knowledge and skills come third, not first. They exist to support the behaviors.</li>
                <li><strong>Agree on the measure upfront.</strong> Get your stakeholder to sign off on what success looks like before development starts. It is much harder to argue about evidence after launch.</li>
              </ul>
              <p>
                This is needs analysis doing its real job. If you cannot name the outcome and the behavior, you are not ready to design.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">03</span>
              <h2 className="text-xl font-bold text-heading">Know What Each Level Actually Measures</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Models help, as long as you know what each level can and cannot tell you. Kirkpatrick Partners defines the four levels this way:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Level 1, Reaction:</strong> the degree to which learners find the experience &ldquo;favorable, engaging, relevant.&rdquo;</li>
                <li><strong>Level 2, Learning:</strong> the degree to which they acquire the intended knowledge and skills, along with attitude, confidence and commitment.</li>
                <li><strong>Level 3, Behavior:</strong> the degree to which they &ldquo;perform the critical behaviors&rdquo; in their work environment.</li>
                <li><strong>Level 4, Results:</strong> the degree to which &ldquo;targeted organizational outcomes occur.&rdquo;</li>
              </ul>
              <p>
                LTEM adds useful detail in the middle. Between knowledge and transfer, it separates decision-making competence from task competence. In practice, that means testing whether people can make the right call in a realistic situation, and whether they can actually perform the task, before you assume it will show up on the job.
              </p>
              <p>
                You do not need to measure every level for every course. You do need to be honest about which level your data comes from.
              </p>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">04</span>
              <h2 className="text-xl font-bold text-heading">Build Evidence Into the Design, Not After It</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                The best evaluation data comes from activities that are part of the learning itself. If you design them in from the start, measurement stops being an extra project.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Scenario-based assessments.</strong> Replace recall questions with realistic decisions. A learner who picks the right response to a difficult customer tells you more than one who remembers the policy number.</li>
                <li><strong>Performance tasks and checklists.</strong> Have learners do the task, then score it against a clear checklist. The same checklist can go to managers for on-the-job observation.</li>
                <li><strong>Baseline data before launch.</strong> Capture the business metric and current behavior before the course goes live. Without a before, there is no after.</li>
                <li><strong>Planned follow-up points.</strong> Schedule check-ins a few weeks and a few months after launch. Behavior change shows up over time, not at the end of the module.</li>
                <li><strong>Support on the job.</strong> Job aids, refreshers and nudges keep the behavior going. Kirkpatrick Partners calls an accountability and support package crucial to success at Level 3.</li>
              </ul>
              <p>
                If an activity produces no evidence, ask whether it belongs in the course.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">05</span>
              <h2 className="text-xl font-bold text-heading">Make Managers Your Measurement Partners</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Training happens in a module. Behavior happens on a team. Kirkpatrick Partners describes the performance environment as something that can &ldquo;support or block progress at each level.&rdquo; In most organizations, that environment is the learner&rsquo;s manager.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Brief managers before launch.</strong> Tell them what their people are learning and what behavior to look for.</li>
                <li><strong>Give them a simple tool.</strong> A short observation checklist or a three-question check-in beats a long survey nobody fills out.</li>
                <li><strong>Ask them what changed.</strong> Managers see the work every day. Their observations are some of the most credible evidence you can collect.</li>
                <li><strong>Close the loop.</strong> Share what you learn with them. Managers who see results become your strongest advocates.</li>
              </ul>
              <p>
                When behavior does not change, the cause is often the environment, not the training. Managers are how you find out.
              </p>
            </div>
          </div>

          {/* Section 6 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">06</span>
              <h2 className="text-xl font-bold text-heading">Report the Story, Not the Spreadsheet</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Stakeholders do not want every data point. They want to know whether the investment worked and what to do next.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Lead with the business result.</strong> Start with the outcome you agreed on at the beginning, then show how the program contributed to it.</li>
                <li><strong>Show the chain of evidence.</strong> Reaction, learning, behavior, results. Each level supports the next, and the chain is more convincing than any single number.</li>
                <li><strong>Be honest about contribution.</strong> Training rarely moves a metric on its own. Say what else was going on. Credibility is worth more than a bigger claim.</li>
                <li><strong>Use it to improve.</strong> Evaluation is not a report card. It tells you what to fix in the next version.</li>
              </ul>
            </div>
          </div>

          {/* Callout box */}
          <div className="mt-10 rounded-card border border-edge bg-surface-2 p-6">
            <h2 className="text-lg font-bold text-heading">The Honest Bottom Line</h2>
            <div className="mt-3 space-y-3">
              <p>
                If the only evidence you have at the end of a project is a completion rate and a satisfaction score, the problem started at the beginning. Evaluation is not a phase you get to after development. It is a set of decisions you make during analysis and design.
              </p>
              <p>
                The instructional designers who will be trusted with bigger budgets in 2027 are the ones who can answer one question clearly: what changed because of this training?
              </p>
              <p>
                Start your next project by writing down the answer you want to be able to give. Then design backwards from there.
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
          <ShareButtons title="Beyond the Smile Sheet: How to Prove Your Training Actually Worked" />
        </div>
      </ScrollReveal>

      {/* ── Courses promo banner ────────────────────────────────────────────── */}
      <ScrollReveal>
        <CoursesBanner />
      </ScrollReveal>

    </article>
  )
}
