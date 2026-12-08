import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/metadata"
import Image from "next/image"
import ScrollReveal from "@/components/ui/ScrollReveal"
import ShareButtons from "@/components/ui/ShareButtons"
import CoursesBanner from "@/components/ui/CoursesBanner"

export const metadata: Metadata = generatePageMetadata({
  title: "Learning Design Trends for 2027: From Faster Content to Better Learning",
  description:
    "Six learning design trends for 2027, from AI practice and AI literacy to measuring capability, and how to turn AI's speed into better learning.",
  path: "/post/learning-design-trends-for-2027",
  ogImage: "/blog/learning-design-trends-for-2027.jpg",
})

const nextSteps = [
  {
    title: "Download the AI-Augmented Instructional Design white paper",
    description:
      "A practical guide to building AI into your design process without losing what makes your work valuable.",
    href: "/ai-instructional-design-whitepaper",
    label: "Get the white paper",
  },
  {
    title: "Read Beyond the Smile Sheet",
    description:
      "How to define results first and show that your training actually changed something.",
    href: "/post/beyond-the-smile-sheet",
    label: "Read the post",
  },
  {
    title: "Join the IDC community free",
    description:
      "Share which 2027 trend you&rsquo;re taking on and see what other designers and teachers are trying.",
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
          {["Trends", "AI", "L&D"].map(t => (
            <span key={t} className="inline-flex items-center gap-1.5 rounded-full bg-surface-2 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-copy-muted">
              <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              {t}
            </span>
          ))}
        </div>

        <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-heading sm:text-4xl">
          Learning Design Trends for 2027: From Faster Content to Better Learning
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-copy-dim">
          <span className="font-semibold text-copy-muted">Travis Jordan</span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Dec 7, 2026
          </span>
          <span className="flex items-center gap-1">
            <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6l4 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            9 min read
          </span>
        </div>
      </ScrollReveal>

      {/* ── Hook / Summary blurb ────────────────────────────────────────────── */}
      <ScrollReveal delay={1}>
        <blockquote className="mt-10 border-l-4 border-accent pl-5">
          <p className="text-lg font-medium leading-relaxed text-copy-muted italic">
            &ldquo;The question for 2027 isn&rsquo;t how quickly you can build a course. It&rsquo;s whether anyone does anything differently because of it.&rdquo;
          </p>
        </blockquote>
      </ScrollReveal>

      {/* ── Featured Image ──────────────────────────────────────────────────── */}
      <ScrollReveal delay={1}>
        <div className="relative mt-10 aspect-video overflow-hidden rounded-card">
          <Image
            src="/blog/learning-design-trends-for-2027.jpg"
            alt="Two colleagues sitting together in a sunlit studio, talking through an idea"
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
            Last December, we wrote that generative AI was becoming a genuine creative partner for learning experience designers. A year later, that prediction has largely come true. Most L&amp;D teams now use AI somewhere in their work, and many of us can draft a storyboard, a quiz or a scenario in a fraction of the time it used to take.
          </p>

          <p>
            But speed has turned out to be the easy part. In a survey of 831 L&amp;D practitioners that Synthesia, an AI video company, ran this fall, 75% named faster content creation as one of the clearest impacts they had seen from AI, while only 11% named improved on-the-job performance. We got faster, but we haven&rsquo;t yet shown that learning got better.
          </p>

          <p>
            That gap is what makes 2027 so interesting. The six trends below are all, in one way or another, about what you do with the time AI gives back. Whether you design for a corporate team, a university or your own classroom, each one is a chance to put that time into the kind of work that actually changes what people can do.
          </p>

          {/* Section 1 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">01</span>
              <h2 className="text-xl font-bold text-heading">Speed Stops Being the Story</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                For the past two years, the headline about AI in learning has been how much faster we can build things. In 2027, that headline starts to wear thin, because stakeholders are beginning to ask a harder question: what did all that speed actually buy?
              </p>
              <p>
                The same Synthesia survey found that 73% of respondents now use AI either in specific workflows or widely across their work. One line from the report sums up where many teams find themselves: &ldquo;Working faster is a trap if speed is the only thing you can show.&rdquo; Training Industry makes a similar point in its 2027 trends, noting that &ldquo;AI can make content creation faster, but that doesn&rsquo;t mean L&amp;D should create more.&rdquo; In its research on 2026 buyer spending priorities, course development ranked only fourth.
              </p>
              <p>
                Here is where the time AI saves can do the most good:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Analysis before production.</strong> Spend the hours you used to spend drafting on understanding the performance problem, because a fast course built for the wrong problem is still the wrong course.</li>
                <li><strong>Practice and feedback.</strong> Put more of your design effort into realistic practice, which is where learners actually build skill.</li>
                <li><strong>Follow-up after launch.</strong> Use the time to check in with learners and managers a few weeks later, when you can see whether anything has changed.</li>
              </ul>
              <p>
                If AI cut your development time in half this year, the most valuable thing you can do with the other half is make sure the work matters.
              </p>
            </div>
          </div>

          {/* Section 2 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">02</span>
              <h2 className="text-xl font-bold text-heading">Practice Becomes the Product</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                Last year, we wrote about immersive learning through extended reality. The promise was real, but headsets and custom simulations stayed out of reach for most teams. In 2027, a far more accessible kind of practice is moving into the mainstream: AI-powered role-play, where learners rehearse a feedback conversation, a sales call or a difficult customer interaction with an AI partner and get feedback right away.
              </p>
              <p>
                What makes this matter is the kind of evidence it produces. As Farnaz Ronaghi, co-founder of the learning platform NovoEd, wrote for Training Industry this fall, &ldquo;Completion data tells you who finished training. Practice data can show how people respond inside a simulated situation.&rdquo; She points to a 2005 meta-analysis of 117 behavior modeling studies, which found that knowledge gains tended to fade over time while skills and on-the-job behavior held up or even improved. Practice has always been how people build skill, and AI is making it far cheaper to offer.
              </p>
              <p>
                It also fits what organizations say they need. LinkedIn reported in January that 75% of companies agree people skills are even more important in the age of AI, and those are exactly the skills that improve with rehearsal.
              </p>
              <p>
                The design work is where your expertise shows:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Ground scenarios in reality.</strong> Build them from how conversations really happen in your organization rather than from a generic script.</li>
                <li><strong>Define what good looks like.</strong> Write a clear rubric so that the feedback learners receive reflects your standards and not just the tool&rsquo;s defaults.</li>
                <li><strong>Connect practice to coaching.</strong> Make sure what learners do in practice shapes the conversations they have with their managers afterward.</li>
              </ul>
              <p>
                Ronaghi also offers a fair caution: &ldquo;AI role-play isn&rsquo;t the future of workplace learning. That&rsquo;s too broad a claim.&rdquo; It is a powerful way to build readiness, and it works best when a skilled designer decides what to practice and why.
              </p>
            </div>
          </div>

          {/* Section 3 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">03</span>
              <h2 className="text-xl font-bold text-heading">AI That Teaches Instead of Tells</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                For teachers and designers in education, the question has shifted. It is no longer whether learners will use AI, because many already do. The question for 2027 is how they use it, and whether the AI tools in front of them help them think or simply hand them answers.
              </p>
              <p>
                The research so far points in a clear direction. In a January analysis for the Brookings Institution, Mary Burns argues that effective AI tutoring should &ldquo;teach, not tell,&rdquo; guiding students with questions rather than giving them direct answers. She also notes that &ldquo;many claims about the educational benefits of generative AI have outpaced high-quality evidence,&rdquo; which is a good reason to design carefully rather than assume.
              </p>
              <p>
                One of the larger new studies supports that view. In a randomized experiment with more than 6,000 middle-school students, published as an NBER working paper in August, researchers found that AI support helped students recover from their mistakes, and that the most encouraging gains came when the AI was built into a mastery-based practice routine, even though those gains were modest. The authors conclude that tools like these pay off &ldquo;only if students use them to reason through mistakes rather than avoid effort.&rdquo;
              </p>
              <p>
                Students notice the difference, too. The Digital Education Council&rsquo;s 2026 global survey of more than 45,000 students and faculty in 35 countries found that only 5% of students who had experienced AI in their courses said it had transformed how they learn, and only 29% believed their instructors were well equipped to guide them on AI use.
              </p>
              <p>
                A few design moves make the difference:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Give hints before answers.</strong> Set up AI tools, or the prompts you give students, so that the first response is a question or a nudge rather than a solution.</li>
                <li><strong>Build in productive struggle.</strong> Leave room for learners to work through a problem before help arrives, because that effort is where much of the learning happens.</li>
                <li><strong>Assess the reasoning.</strong> Ask learners to explain their thinking, compare approaches or critique an AI answer, so that a polished output alone doesn&rsquo;t earn the grade.</li>
              </ul>
            </div>
          </div>

          {/* Section 4 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">04</span>
              <h2 className="text-xl font-bold text-heading">AI Literacy Becomes Everyone&rsquo;s Curriculum</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                AI literacy is quickly moving from a nice-to-have to an expectation, and in many organizations, L&amp;D is the team being asked to deliver it.
              </p>
              <p>
                Part of that pressure is regulatory. Article 4 of the EU AI Act requires organizations that build or use AI systems to take measures to support the AI literacy of their staff. The rule has applied since February 2025, and since August 2026, national authorities in the EU have been able to supervise and enforce it. The law doesn&rsquo;t set a single &ldquo;sufficient&rdquo; level of AI literacy, and the European Commission&rsquo;s Q&amp;As on the rule caution that simply handing staff a tool&rsquo;s instructions for use may not be enough. If your organization operates in Europe, that is a strong case for training designed around real roles and real tools.
              </p>
              <p>
                The job market is pointing the same way, with LinkedIn reporting that U.S. jobs requiring AI literacy skills grew 70% year over year. In schools, the need is just as pressing. A Gallup and Walton Family Foundation survey of 2,069 U.S. K-12 teachers earlier this year found that only 18% had received formal guidance on AI from their administrators, and 34% had received no guidance on any of the ten tasks the survey asked about.
              </p>
              <p>
                The most useful AI literacy programs share a few traits:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Role-specific rather than generic.</strong> Show people what a particular tool does in their own job, instead of offering one general introduction for everyone.</li>
                <li><strong>Honest about limits.</strong> Teach where AI tends to go wrong, so that people know what to double-check.</li>
                <li><strong>Practical about judgment.</strong> Help people decide when AI is the right tool, what to disclose and what information should never go into it.</li>
              </ul>
              <p>
                This is a natural fit for instructional designers, because good AI literacy is less about the technology itself and more about helping people make sound decisions with it.
              </p>
            </div>
          </div>

          {/* Section 5 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">05</span>
              <h2 className="text-xl font-bold text-heading">Your Team&rsquo;s AI Practice Grows Up</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                For most instructional designers, AI started as a personal experiment. In 2027, it needs to become a shared practice, with standards your whole team can count on.
              </p>
              <p>
                The numbers show how far we&rsquo;ve come and how much is still informal. In Dr. Luke Hobson&rsquo;s survey of 587 instructional designers this spring, 73% said they use AI often or daily, and 79% named saving time as a primary reason for using it, compared with 58% who named improving quality. Only 27% had learned about AI through formal professional development, while 65% had picked it up from social media. A survey of 1,320 L&amp;D professionals by LearnUpon, an LMS company, found that 63% of leaders say everyone on their team uses a different, unaligned approach to AI, and that while 86% call human review non-negotiable, only 26% have a consistent process for it.
              </p>
              <p>
                At the same time, vendors are introducing more autonomous, &ldquo;agentic&rdquo; AI tools that can take on multi-step tasks on their own. Whatever you make of that trend, it raises the stakes for clear review standards.
              </p>
              <p>
                A good team AI practice usually includes:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Approved tools and data rules.</strong> Agree on which tools the team uses and what information should never be entered into them.</li>
                <li><strong>A shared prompt library.</strong> Keep the prompts that work well for objectives, scenarios and assessments, so that good practice spreads instead of staying with one person.</li>
                <li><strong>A review checklist.</strong> Decide what a person checks before anything AI-assisted reaches learners, from accuracy and tone to accessibility.</li>
                <li><strong>Disclosure norms.</strong> Be clear with stakeholders and learners about how AI was used in the work.</li>
              </ul>
              <p>
                Hobson&rsquo;s survey also found that 73% of designers believe the core skills of instructional design can&rsquo;t be replaced by AI. A shared practice is how you protect those skills while still getting the full benefit of the tools.
              </p>
            </div>
          </div>

          {/* Section 6 */}
          <div className="mt-10">
            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-black text-accent opacity-40 select-none">06</span>
              <h2 className="text-xl font-bold text-heading">Measuring Capability, Not Completion</h2>
            </div>
            <div className="mt-4 space-y-4">
              <p>
                The final trend ties the others together. As skills shift faster, organizations want evidence of what people can actually do, not just a record of what they finished.
              </p>
              <p>
                The scale of change makes the case. The World Economic Forum&rsquo;s Future of Jobs Report 2025 found that employers expect 39% of workers&rsquo; core skills to change by 2030, and Josh Bersin&rsquo;s research this year found that 74% of companies say they aren&rsquo;t keeping up with their demand for new skills. In response, Training Industry names workforce capability measurement as a 2027 trend and reports that about 42% of organizations are prioritizing better capability metrics.
              </p>
              <p>
                Most teams still have a gap to close. In the Synthesia survey, 72% of respondents measure participation, while well under half measure on-the-job performance. The good news is that several of the trends above make capability easier to see, because practice data from role-play, scenario-based assessments and manager observations all show what people can do in ways a completion rate never could.
              </p>
              <p>
                If you want a deeper look at how to design for evidence from the start, our recent post, <Link href="/post/beyond-the-smile-sheet" className="font-semibold text-accent hover:underline">Beyond the Smile Sheet</Link>, walks through it step by step. For 2027, the simplest place to begin is to choose one program and decide, before you build it, what evidence will show that people can do something new.
              </p>
            </div>
          </div>

          {/* Callout box */}
          <div className="mt-10 rounded-card border border-edge bg-surface-2 p-6">
            <h2 className="text-lg font-bold text-heading">The Bottom Line</h2>
            <div className="mt-3 space-y-3">
              <p>
                AI gave L&amp;D back a great deal of time in 2026. The designers and teachers who thrive in 2027 will be the ones who spend that time on the work AI can&rsquo;t do alone: understanding the real problem, designing meaningful practice, helping learners think for themselves and showing what changed as a result.
              </p>
              <p>
                You don&rsquo;t need to take on all six trends at once. Pick the one closest to what your learners need right now, start there, and let what you learn guide your next step.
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
          <ShareButtons title="Learning Design Trends for 2027: From Faster Content to Better Learning" />
        </div>
      </ScrollReveal>

      {/* ── Courses promo banner ────────────────────────────────────────────── */}
      <ScrollReveal>
        <CoursesBanner />
      </ScrollReveal>

    </article>
  )
}
