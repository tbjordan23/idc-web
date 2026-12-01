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
      "Learn the five focus areas, the data-gathering methods and how to tell whether training is the right solution.",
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
            &ldquo;A 4.6 out of 5 tells you that people liked the session, but it doesn&rsquo;t tell you whether anyone will do anything differently on Monday.&rdquo;
          </p>
        </blockquote>
      </ScrollReveal>

      {/* ── Featured Image ──────────────────────────────────────────────────── */}
      <ScrollReveal delay={1}>
        <div className="relative mt-10 aspect-video overflow-hidden rounded-card">
          <Image
            src="/blog/beyond-the-smile-sheet.jpg"
            alt="A session feedback card rated 4.6 out of 5, with an arrow leading to a chart that asks what changed on the job across reaction, learning, behavior and results"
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
            It&rsquo;s the end of the year, budgets for 2027 are being set, and someone in finance is asking what all that training actually did. For a lot of L&amp;D teams, the honest answer is a stack of satisfaction surveys and a completion report, which is evidence that people attended rather than evidence that anything changed.
          </p>

          <p>
            The fix isn&rsquo;t a better survey at the end of the course. Measurement is a design decision, and it has to be made before you build anything. In this article, we&rsquo;ll walk through how to design for evidence from the very first day of a project.
          </p>

          {/* Section 1 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">01</span>
              <h2 className="text-xl font-bold text-heading">Why Completion and Satisfaction Aren&rsquo;t Enough</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Most L&amp;D reporting stops at the numbers that are easiest to collect. Will Thalheimer&rsquo;s Learning-Transfer Evaluation Model (LTEM) puts those numbers in perspective by placing attendance, activity and learner perception at the bottom of its eight tiers, well below the tiers that show real competence and transfer.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Completion measures exposure.</strong> It tells you that someone clicked through the course, but it says nothing about what they can now do.</li>
                <li><strong>Satisfaction measures comfort.</strong> Learners can enjoy a session that changes nothing about their work, and they can dislike one that changes a great deal.</li>
                <li><strong>Knowledge checks measure recall.</strong> Understanding a topic well enough to pass a quiz doesn&rsquo;t guarantee that someone can apply it under real working conditions.</li>
              </ul>
              <p>
                In other words, &ldquo;liked it&rdquo; is not the same as &ldquo;learned it,&rdquo; and &ldquo;learned it&rdquo; is not the same as &ldquo;uses it.&rdquo;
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
                Kirkpatrick Partners is direct about this, stating that &ldquo;it is critical to start with Level 4: Results.&rdquo; Before you write a single objective, you need to know what the organization expects to be different once the training is done.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Name the business outcome.</strong> Choose something the business already tracks, such as fewer errors, faster ramp-up for new hires, fewer escalations or higher first-call resolution.</li>
                <li><strong>Name the critical behaviors.</strong> Ask what people need to do differently on the job to move that number, and describe it specifically enough that a manager could observe it.</li>
                <li><strong>Then decide what people need to learn.</strong> Knowledge and skills come third rather than first, because they exist to support the behaviors you just named.</li>
                <li><strong>Agree on the measure up front.</strong> Ask your stakeholder to sign off on what success looks like before development starts, because it&rsquo;s much harder to agree on evidence after the course has launched.</li>
              </ul>
              <p>
                This is needs analysis doing its real job. If you can&rsquo;t yet name the outcome and the behavior, you aren&rsquo;t ready to start designing.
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
                Evaluation models are helpful as long as you know what each level can and can&rsquo;t tell you. Kirkpatrick Partners defines the four levels this way:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Level 1, Reaction,</strong> is the degree to which learners find the experience &ldquo;favorable, engaging, relevant.&rdquo;</li>
                <li><strong>Level 2, Learning,</strong> is the degree to which they acquire the intended knowledge and skills, along with attitude, confidence and commitment.</li>
                <li><strong>Level 3, Behavior,</strong> is the degree to which they &ldquo;perform the critical behaviors&rdquo; in their work environment.</li>
                <li><strong>Level 4, Results,</strong> is the degree to which &ldquo;targeted organizational outcomes occur.&rdquo;</li>
              </ul>
              <p>
                LTEM adds useful detail to the middle of that range by separating decision-making competence from task competence. In practice, that means testing whether people can make the right call in a realistic situation and whether they can actually perform the task, before you assume either one will show up on the job.
              </p>
              <p>
                You don&rsquo;t need to measure every level for every course, but you do need to be honest about which level your data actually comes from.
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
                The best evaluation data comes from activities that are already part of the learning. When you design them in from the start, measurement stops being an extra project you have to squeeze in after launch.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Use scenario-based assessments.</strong> Replace recall questions with realistic decisions, because a learner who picks the right response to a difficult customer tells you far more than one who remembers the policy number.</li>
                <li><strong>Use performance tasks and checklists.</strong> Have learners do the task and score it against a clear checklist, which managers can then use for on-the-job observation as well.</li>
                <li><strong>Capture baseline data before launch.</strong> Record the business metric and current behavior before the course goes live, since without a clear before, there&rsquo;s no meaningful after.</li>
                <li><strong>Plan your follow-up points.</strong> Schedule check-ins a few weeks and a few months after launch, because behavior change shows up over time rather than at the end of a module.</li>
                <li><strong>Support people on the job.</strong> Job aids, refreshers and nudges help keep the new behavior going, and Kirkpatrick Partners calls this kind of accountability and support package crucial to success at Level 3.</li>
              </ul>
              <p>
                If an activity doesn&rsquo;t produce any evidence, it&rsquo;s worth asking whether it belongs in the course at all.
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
                Training happens in a module, but behavior happens on a team. Kirkpatrick Partners describes the performance environment as something that can &ldquo;support or block progress at each level,&rdquo; and in most organizations, that environment is the learner&rsquo;s manager.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Brief managers before launch.</strong> Let them know what their people are learning and which behaviors to look for once the training is done.</li>
                <li><strong>Give them a simple tool.</strong> A short observation checklist or a three-question check-in will get far more use than a long survey that nobody fills out.</li>
                <li><strong>Ask them what changed.</strong> Managers see the work every day, so their observations are some of the most credible evidence you can collect.</li>
                <li><strong>Close the loop.</strong> Share what you learn with them, because managers who see results tend to become your strongest advocates.</li>
              </ul>
              <p>
                When behavior doesn&rsquo;t change, the cause is often the environment rather than the training, and managers are how you find that out.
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
                Stakeholders don&rsquo;t want to see every data point. What they want to know is whether the investment worked and what to do next.
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Lead with the business result.</strong> Start with the outcome you agreed on at the beginning, and then show how the program contributed to it.</li>
                <li><strong>Show the chain of evidence.</strong> Walk through reaction, learning, behavior and results in order, since each level supports the next and the full chain is more convincing than any single number.</li>
                <li><strong>Be honest about contribution.</strong> Training rarely moves a metric on its own, so say what else was going on at the time, because your credibility is worth more than a bigger claim.</li>
                <li><strong>Use it to improve.</strong> Evaluation is less a report card than a guide to what you should fix in the next version.</li>
              </ul>
            </div>
          </div>

          {/* Callout box */}
          <div className="mt-10 rounded-card border border-edge bg-surface-2 p-6">
            <h2 className="text-lg font-bold text-heading">The Bottom Line</h2>
            <div className="mt-3 space-y-3">
              <p>
                If the only evidence you have at the end of a project is a completion rate and a satisfaction score, the problem started at the beginning. Evaluation isn&rsquo;t a phase you reach after development, but a set of decisions you make during analysis and design.
              </p>
              <p>
                The instructional designers who will be trusted with bigger budgets in 2027 are the ones who can clearly answer one question: what changed because of this training?
              </p>
              <p>
                So start your next project by writing down the answer you want to be able to give, and then design backwards from there.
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
