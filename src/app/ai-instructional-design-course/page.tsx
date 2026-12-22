import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/metadata"
import Hero from "@/components/ui/Hero"
import ScrollReveal from "@/components/ui/ScrollReveal"
import Link from "next/link"
import CourseScreenshotCarousel, { type CourseScreenshot } from "@/components/ui/CourseScreenshotCarousel"

export const metadata: Metadata = generatePageMetadata({
  title: "AI and Instructional Design Course",
  description:
    "Learn to use AI in every phase of ADDIE with practical prompts, real examples and hands-on practice. Self-paced, with handouts, quizzes and a certificate.",
  path: "/ai-instructional-design-course",
  ogImage: "/course-ai-instructional-design.png",
})

const aiScreenshots: CourseScreenshot[] = [
  {
    src: "/course-screenshots/ai/intro-video.png",
    alt: "Course introduction video for AI and Instructional Design, ready to play in the course player",
    caption: "A short welcome video introduces the course and shows you where AI fits into your design work",
  },
  {
    src: "/course-screenshots/ai/addie-phase-slides.png",
    alt: "Narrated slide showing what AI handles and what you handle in the Design phase of ADDIE",
    caption: "Narrated, image-rich slides show where AI helps in each ADDIE phase, and where your judgment needs to lead",
  },
  {
    src: "/course-screenshots/ai/kirkpatrick-levels.png",
    alt: "Interactive slides showing how AI supports each of Kirkpatrick's four levels of evaluation",
    caption: "Click through interactive slides to explore real applications, like using AI at each of Kirkpatrick's four levels",
  },
  {
    src: "/course-screenshots/ai/practice-quiz-question.png",
    alt: "Practice quiz question asking which evaluation tasks are good candidates for AI assistance, with two of four answers selected",
    caption: "Hands-on practice quizzes give you instant feedback before you move on",
  },
  {
    src: "/course-screenshots/addie/AI-ChatID.png",
    alt: "ChatID AI agent interface with prompts for creating instructional design artifacts",
    caption: "Practice with ChatID, IDC's AI instructional design assistant, to draft real design artifacts as you learn",
  },
  {
    src: "/course-screenshots/ai/lesson-handouts.png",
    alt: "Two pages from the AI-Powered Design lesson handout",
    caption: "Six printable handouts give you the key ideas, prompts and checklists from each section",
  },
  {
    src: "/course-screenshots/ai/conclusion-video.png",
    alt: "Conclusion video slide reading Let AI draft. You decide. Always review.",
    caption: "A closing video brings it all together with a simple rhythm you can carry into every project",
  },
  {
    src: "/course-screenshots/addie/community-forum-2.png",
    alt: "IDC online community Feed page with recent discussion posts",
    caption: "A built-in community keeps you connected with other designers who are learning to work with AI too",
  },
  {
    src: "/course-screenshots/learner-hub-home.png",
    alt: "Thinkific learner home page showing courses in progress, more IDC courses, suggested learning goals and community highlights",
    caption: "Your learner home keeps every course in one place, so you can track your progress and pick up right where you left off",
  },
  {
    src: "/course-screenshots/ai/certificate.png",
    alt: "Certificate of Completion for AI and Instructional Design",
    caption: "Earn a professional certificate you can share on LinkedIn or include in your portfolio",
  },
]

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What is the AI and Instructional Design course?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "AI and Instructional Design is a practical, self-paced online course from Instructional Design Central. It shows instructional designers how to use AI in every phase of the ADDIE model, from analysis to evaluation, with real prompts, example scenarios and hands-on practice in ChatID. The course includes videos, audio narration, lesson handouts, practice quizzes, a final exam and a professional certificate.",
      },
    },
    {
      "@type": "Question",
      name: "Who is the AI and Instructional Design course for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The course is for instructional designers, learning experience designers, trainers and educators who want to use AI in their design work with confidence. It works for people who are new to AI tools as well as experienced designers who want a clear, repeatable workflow for using AI responsibly.",
      },
    },
    {
      "@type": "Question",
      name: "What will I be able to do after completing the AI and Instructional Design course?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You will be able to use AI to summarize analysis data, draft objectives, design documents and storyboards, create first drafts of course assets, plan rollouts and analyze evaluation feedback, while knowing where your own judgment must lead. You will also earn a professional certificate when you score 85% or higher on the final exam.",
      },
    },
  ],
}

const courseFeatures = [
  {
    title: "6 Lessons",
    description:
      "Six focused lessons with 24 learning objectives that walk you through AI in every phase of ADDIE, from analysis to evaluation, plus a conclusion video that pulls it all together.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    title: "Videos and Audio Narration",
    description:
      "A welcome video and a closing video bookend the course, and audio narration guides you through the lessons, so you can listen along and learn the way that works best for you.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.87v6.26a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "ChatID Practice",
    description:
      "Every lesson ends with a practice activity in ChatID, IDC's free instructional design plugin for ChatGPT, so you build real skill by drafting, reviewing and refining real design artifacts.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
  {
    title: "Real-World Examples",
    description:
      "Example scenarios show how designers use AI on actual projects, like turning SME interviews into a needs analysis or drafting a storyboard shell, and where human judgment has to step in.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
  {
    title: "Practice Quizzes",
    description:
      "A short quiz after every lesson gives you immediate feedback, so you know what's sticking before you move on to the next phase.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
  },
  {
    title: "Lesson Handouts",
    description:
      "Six printable PDF handouts capture the key ideas, ready-to-use prompts and review checklists from each section. Keep them at your desk for your next project.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
    ),
  },
  {
    title: "Interactive Lessons",
    description:
      "Click-to-reveal content, phase-by-phase walkthroughs and visual frameworks keep you engaged and make it easy to see how AI fits into your workflow.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    title: "Discussions",
    description:
      "Share what's working, ask questions and learn from other designers who are figuring out AI too. Every lesson has a discussion space built in.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    title: "Mobile Ready",
    description:
      "Learn wherever you are. The course is fully responsive, so you can work through each lesson on any device, on your own schedule.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    title: "Professional Certificate",
    description:
      "Score 85% or higher on the final exam and earn a certificate in AI and Instructional Design you can share on LinkedIn, your resume or with employers.",
    icon: (
      <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
  },
]

const chapters = [
  {
    number: "01",
    title: "AI and Instructional Design Overview",
    lessonStart: 1,
    lessons: [
      "Explain why AI is a high-leverage opportunity for instructional designers right now.",
      "Identify which tasks in a typical ID workflow are strongest candidates for AI assistance.",
      "Distinguish between tasks where AI should lead and tasks where human judgment must lead.",
      "Apply the AI-augmented ADDIE framework to a course project you are currently working on.",
    ],
  },
  {
    number: "02",
    title: "AI-Powered Analysis",
    lessonStart: 5,
    lessons: [
      "Set up an AI-assisted workflow for capturing and summarizing SME interviews.",
      "Write an effective prompt to extract themes and candidate objectives from a transcript.",
      "Use AI to produce a structured first-draft needs analysis from interview data.",
      "Identify the questions AI cannot answer, and where your design judgment must lead.",
    ],
  },
  {
    number: "03",
    title: "AI-Powered Design",
    lessonStart: 9,
    lessons: [
      "Draft learning objectives using AI with Bloom's Taxonomy alignment.",
      "Generate a first-pass design document from a needs analysis input.",
      "Build a storyboard shell using AI with screen text, narration and media notes.",
      "Write an effective prompt for a branching scenario with decision points and feedback.",
    ],
  },
  {
    number: "04",
    title: "AI-Powered Development",
    lessonStart: 13,
    lessons: [
      "Identify which development tasks AI can draft and which need your review.",
      "Write prompts that produce on-brand screen copy, images and quiz items.",
      "Use AI tools to create narration audio and video from an approved script.",
      "Apply a quality and accessibility review before AI-generated assets reach learners.",
    ],
  },
  {
    number: "05",
    title: "AI-Powered Implementation",
    lessonStart: 17,
    lessons: [
      "Use AI to draft rollout plans, launch communications, FAQs and facilitator guides.",
      "Plan a pilot and use AI to organize early learner feedback.",
      "Describe how AI course assistants and translation tools can support learners at launch.",
      "Set guardrails for accuracy, data privacy and human review during rollout.",
    ],
  },
  {
    number: "06",
    title: "AI-Powered Evaluation",
    lessonStart: 21,
    lessons: [
      "Use AI to draft an evaluation plan and survey questions aligned to Kirkpatrick's four levels.",
      "Analyze open-text feedback with AI to find themes and supporting quotes.",
      "Use AI to spot patterns in assessment and performance data.",
      "Verify AI-generated findings before you report results or recommend changes.",
    ],
  },
  {
    number: "07",
    title: "Conclusion and Final Exam",
    lessonStart: 25,
    plain: true,
    lessons: [
      "Watch the conclusion video for a recap of AI in every ADDIE phase and the habits to carry into your next project.",
      "Take the final exam and score 85% or higher to earn your certificate.",
      "Share your thoughts in a short course survey.",
    ],
  },
]

const courseBenefits = [
  { label: "6 Lessons" },
  { label: "Videos and Audio Narration" },
  { label: "6 Practice Quizzes" },
  { label: "ChatID AI Assistant" },
  { label: "6 Lesson Handouts" },
  { label: "Discussion Groups" },
  { label: "Final Exam" },
  { label: "Shareable Certificate" },
]

const ENROLL_URL = "https://idcentral.thinkific.com/courses/ai-and-instructional-design/enroll"

export default function AIInstructionalDesignCourse() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero
        title="AI and Instructional Design Course and Certificate"
        subtitle="Bring AI into every phase of your design work, and keep your judgment right where it belongs."
        cta={{ label: "Enroll Now", href: ENROLL_URL, target: "_blank" }}
      />

      {/* Intro paragraph */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <p className="text-base font-medium leading-relaxed text-copy-muted">
            AI is already changing how learning gets designed, and you don&rsquo;t have to figure it out alone. This course shows you how to use AI with confidence in every phase of the ADDIE model, from summarizing SME interviews during analysis to finding themes in learner feedback during evaluation. You&rsquo;ll practice with real prompts and real examples, and you&rsquo;ll learn where AI genuinely saves you time, where it falls short, and where your expertise has to lead. Whether you&rsquo;re curious about AI or already using it every day, you&rsquo;ll finish with a workflow you trust and the skills to keep your learners at the center.
          </p>
        </ScrollReveal>
      </section>

      {/* Approach callout */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="rounded-card border border-edge bg-surface-2 p-8 shadow-card">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">How You&rsquo;ll Work With AI</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(20px,2.6vw,28px)", letterSpacing: "-0.04rem" }}
            >
              Let AI Draft. You Decide and Review.
            </h2>
            <div className="mt-2 h-0.5 w-8 rounded bg-accent" />
            <p className="mt-4 text-base font-medium leading-relaxed text-copy-muted">
              The goal isn&rsquo;t to design courses faster for the sake of speed. It&rsquo;s to spend more of your time on the decisions that make learning better. In each lesson you&rsquo;ll explore how to:
            </p>
            <ul className="mt-4 space-y-2 text-base font-medium leading-relaxed text-copy-muted">
              <li className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Turn SME interviews and survey data into a first-draft needs analysis, then confirm the real performance gap yourself.</li>
              <li className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Draft objectives, design documents, storyboards and branching scenarios in a fraction of the time.</li>
              <li className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Review AI-generated content for accuracy, brand and accessibility before it reaches learners.</li>
              <li className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Plan your rollout and analyze learner feedback while keeping learner data private.</li>
            </ul>
          </div>
        </ScrollReveal>
      </section>

      {/* Course Features */}
      <section className="border-t border-edge bg-surface py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">What&rsquo;s Inside</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              Course Features
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {courseFeatures.map((feature, i) => (
              <ScrollReveal key={feature.title} delay={(i % 2 + 1) as 1 | 2} className="h-full">
                <div className="flex h-full gap-5 rounded-card border border-edge bg-surface-2 p-6 shadow-card transition-all duration-200 hover:border-edge-hover">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-glow)] text-accent">
                    {feature.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-extrabold uppercase tracking-widest text-heading">
                      {feature.title}
                    </h3>
                    <div className="mt-1.5 h-0.5 w-6 rounded bg-accent" />
                    <p className="mt-3 text-sm font-medium leading-relaxed text-copy-muted">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Course Preview Carousel */}
      <section className="border-t border-edge py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Course Preview</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              Take a Look Inside
            </h2>
            <p className="mt-3 text-base font-medium leading-relaxed text-copy-muted">
              Real screenshots from the actual course. No mock-ups — this is exactly what you&rsquo;ll experience when you enroll.
            </p>
          </ScrollReveal>
          <div className="mt-8">
            <CourseScreenshotCarousel screenshots={aiScreenshots} />
          </div>
        </div>
      </section>

      {/* Mid-page Enroll CTA */}
      <section className="border-t border-edge bg-surface py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-center gap-4 rounded-card border border-edge bg-surface-2 p-10 text-center shadow-card">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
                Launch Special
              </span>
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Ready to Start?</p>
              <h2
                className="font-extrabold tracking-tight text-heading"
                style={{ fontSize: "clamp(20px,2.5vw,28px)", letterSpacing: "-0.04rem" }}
              >
                Your next step starts here.
              </h2>
              <p className="max-w-md text-sm font-medium leading-relaxed text-copy-muted">
                Learn to use AI with confidence in every phase of your design work, and earn a certificate that shows employers you know how to do it well.
              </p>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-heading">$75</span>
                <span className="text-3xl font-extrabold text-copy-muted line-through opacity-50">$100</span>
                <span className="rounded-full bg-[var(--accent-glow)] px-2.5 py-0.5 text-xs font-bold text-accent">Save 25%</span>
              </div>
              <Link
                href={ENROLL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white btn-shadow hover:bg-accent-hover"
              >
                <svg className="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                Enroll Now
              </Link>
              <p className="text-xs text-copy-muted opacity-70">One-time payment &middot; Lifetime access &middot; Certificate included</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Course Curriculum */}
      <section className="border-t border-edge bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">What You&rsquo;ll Learn</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              Course Curriculum and Outcomes
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-copy-muted">
              You&rsquo;ll start with the big picture: why AI matters for instructional designers right now, and how to decide which tasks AI should lead and which ones need you. From there, you&rsquo;ll move through each phase of ADDIE with practical prompts, real examples and hands-on practice. By the end, you&rsquo;ll have a workflow you can bring into your very next project.
            </p>
          </ScrollReveal>

          <div className="mt-10 space-y-6">
            {chapters.map((chapter, i) => (
              <ScrollReveal key={chapter.number} delay={(i % 2 + 1) as 1 | 2}>
                <div className="rounded-card border border-edge bg-surface-2 p-6 shadow-card">
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-glow)] text-sm font-extrabold tabular-nums text-accent">
                      {chapter.number}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-extrabold tracking-tight text-heading">
                        {chapter.title}
                      </h3>
                      <div className="mt-1.5 h-0.5 w-8 rounded bg-accent opacity-60" />
                      <ul className="mt-4 space-y-2.5">
                        {chapter.lessons.map((lesson, li) => (
                          <li key={li} className="flex items-start gap-3">
                            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-glow)]">
                              <svg className="h-3 w-3 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </span>
                            <span className="text-sm font-medium leading-relaxed text-copy-muted">
                              {!("plain" in chapter && chapter.plain) && (
                                <>
                                  <span className="font-bold text-copy-muted">
                                    Objective {chapter.lessonStart + li}:
                                  </span>{" "}
                                </>
                              )}
                              {lesson}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Course Benefits + Enroll CTA */}
      <section id="enroll" className="border-t border-edge py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Everything Included</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              What You Get With This Course
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-copy-muted">
              One enrollment, everything you need. Here&rsquo;s what&rsquo;s waiting for you inside.
            </p>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {courseBenefits.map((benefit, i) => (
              <ScrollReveal key={benefit.label} delay={(i % 3 + 1) as 1 | 2 | 3}>
                <div className="flex items-center gap-3 rounded-card border border-edge bg-surface p-4 shadow-card">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-glow)]">
                    <svg className="h-4 w-4 text-accent" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  </div>
                  <span className="text-sm font-bold text-heading">{benefit.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={1}>
            <div className="mt-12 flex flex-col items-center gap-4 rounded-card border border-edge bg-surface-2 p-10 text-center shadow-card">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                </svg>
                Launch Special
              </span>
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Ready to Start?</p>
              <h3
                className="font-extrabold tracking-tight text-heading"
                style={{ fontSize: "clamp(20px,2.5vw,28px)", letterSpacing: "-0.04rem" }}
              >
                Your next step starts here.
              </h3>
              <p className="max-w-md text-sm font-medium leading-relaxed text-copy-muted">
                Learn to use AI with confidence in every phase of your design work, and earn a certificate that shows employers you know how to do it well.
              </p>
              <div className="flex items-center gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-heading">$75</span>
                <span className="text-3xl font-extrabold text-copy-muted line-through opacity-50">$100</span>
                <span className="rounded-full bg-[var(--accent-glow)] px-2.5 py-0.5 text-xs font-bold text-accent">Save 25%</span>
              </div>
              <Link
                href={ENROLL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white btn-shadow hover:bg-accent-hover"
              >
                <svg className="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                </svg>
                Enroll Now
              </Link>
              <p className="text-xs text-copy-muted opacity-70">One-time payment &middot; Lifetime access &middot; Certificate included</p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
