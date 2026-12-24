import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/metadata"
import Hero from "@/components/ui/Hero"
import ScrollReveal from "@/components/ui/ScrollReveal"
import BundleBanner from "@/components/ui/BundleBanner"
import Link from "next/link"
import BundlePreviewCarousel, { type BundlePreviewSlide } from "@/components/ui/BundlePreviewCarousel"

export const metadata: Metadata = generatePageMetadata({
  title: "Instructional Design Templates",
  description:
    "Download free instructional design templates — ADDIE template, storyboard template, training needs assessment, and more. Ready to use immediately.",
  path: "/instructionaldesigntemplates",
  ogImage: "/images/young-woman-laptop-content-1.png",
})

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How many templates are included in the package?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Instructional Design Template Kit includes 13 premium templates: ADDIE Template, The Learning Circle Kit™, Instructional Design Document Template, Needs Analysis Template, Training Plan Template, The Learning Design Canvas™, LMS Evaluation Tool, eLearning Evaluation Tool, Course Roadmap Template, Course Evaluation Plan Template, Storyboard Template, Project Plan Template, and Job Aid Template.",
      },
    },
    {
      "@type": "Question",
      name: "What file formats are the templates available in?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All templates are available in Microsoft Word (.docx), PowerPoint (.pptx), and Adobe Acrobat (.pdf) formats. They are ready for immediate digital download upon purchase.",
      },
    },
    {
      "@type": "Question",
      name: "How many licenses are included with purchase?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your purchase includes unlimited licensing. You may share these templates with your colleagues and clients. However, these templates may not be used for resale purposes.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I find free instructional design templates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Instructional Design Central offers a comprehensive library of free instructional design templates including ADDIE model templates, storyboard templates, training needs assessment templates, project plan templates, and more. These templates are designed to help instructional designers accelerate their workflow and maintain consistency across projects.",
      },
    },
  ],
}

const templates = [
  { name: "ADDIE Template", description: "A structured, phase-by-phase template for applying the ADDIE framework to any training or course project, with an AI use plan and an AI content review checklist built in." },
  { name: "The Learning Circle Kit™", description: "IDC&rsquo;s learning strategy framework for targeting, creating, and launching a learning program, with ready-made slides to present it to stakeholders." },
  { name: "Instructional Design Document Template", description: "Capture your full design plan — objectives, strategies, content outline, and assessments — in one polished document." },
  { name: "Needs Analysis Template", description: "Systematically identify performance gaps, root causes, and the learning solutions that will actually move the needle." },
  { name: "Training Plan Template", description: "Map out your full training initiative — timelines, deliverables, audience, and rollout strategy — all in one place." },
  { name: "The Learning Design Canvas™", description: "IDC's one-page visual planning tool for designing learning experiences with speed and clarity." },
  { name: "LMS Evaluation Tool", description: "Compare and score up to three learning management systems, including AI features and data privacy, so you can confidently recommend the right platform." },
  { name: "eLearning Evaluation Tool", description: "Compare up to three eLearning authoring tools side by side against the same requirements, including AI features and data privacy, before you commit." },
  { name: "Course Roadmap Template", description: "Visualize your full course structure — modules, lessons, and sequence — before a single piece of content is built." },
  { name: "Course Evaluation Plan Template", description: "Plan how you&rsquo;ll measure course effectiveness across all four levels — from learner reaction to business impact." },
  { name: "Storyboard Template", description: "Map out screen-by-screen interactions, narration, and media in a format your development team can actually use." },
  { name: "Project Plan Template", description: "Keep your ID projects on track with milestones, owners, timelines, and dependencies all organized in one view." },
  { name: "Job Aid Template", description: "Design clean, usable performance support tools — checklists, quick references, and step-by-step guides your learners will actually reach for." },
]

const testimonials = [
  {
    name: "Sabrina",
    role: "Instructional Designer",
    quote:
      "The instructional design templates very clearly guide you through the design process, from performing a needs analysis to evaluating program effectiveness. They are an asset to any organization that needs to create training!",
  },
  {
    name: "Andrew",
    role: "Learning Business Partner",
    quote:
      "A fantastic template that is both comprehensive and flexible in its application!",
  },
  {
    name: "Jeff",
    role: "eLearning Development Manager",
    quote:
      "These templates are awesome! They give me a great starting point and help me cover all the different points of instructional design. Highly recommend them.",
  },
]

const kitIncludes = [
  { label: "13 Robust Templates" },
  { label: "Word, PPT, PDF Format" },
  { label: "Instant Download" },
  { label: "Unlimited Licensing" },
  { label: "AI Planning Built In" },
  { label: "Professionally Polished" },
]

const P = "/templates/preview"
const previewSlides: BundlePreviewSlide[] = [
  { src: `${P}/template-kit-overview.jpg`, url: "IDC-TEMPLATE-LIBRARY-KIT.zip", alt: "Covers of the instructional design templates in the kit, with the Learning Design Canvas and Course Roadmap", caption: "All 13 templates in one download, in Word, PowerPoint, and PDF" },
  { src: `${P}/addie-template.jpg`, url: "ADDIE-Template-IDC.docx", alt: "ADDIE template cover and the Analysis phase page", caption: "ADDIE Template: work through every phase, with an AI use plan and review checklist built in" },
  { src: `${P}/needs-analysis.jpg`, url: "Needs-Analysis-IDC.docx", alt: "Needs Analysis template cover and project resources page", caption: "Needs Analysis: find the real performance gap, and check whether training is the right fix" },
  { src: `${P}/instructional-design-document.jpg`, url: "Instructional-Design-Document-IDC.docx", alt: "Instructional Design Document cover and needs assessment page", caption: "Instructional Design Document: your full design plan in one polished document" },
  { src: `${P}/storyboard.jpg`, url: "Instructional-Design-Storyboard-IDC.docx", alt: "Storyboard template cover and storyboard page", caption: "Storyboard: narration, on-screen text, interactions, and AI-made media for every screen" },
  { src: `${P}/training-plan.jpg`, url: "Training-Plan-IDC.docx", alt: "Training Plan template cover and course overview page", caption: "Training Plan: audience, lesson plan, schedule, and how you'll measure success" },
  { src: `${P}/project-plan.jpg`, url: "Project-Plan-IDC.docx", alt: "Project Plan template cover and project summary page", caption: "Project Plan: scope, budget, milestones, risks, and sign-off in one view" },
  { src: `${P}/evaluation-plan.jpg`, url: "Evaluation-Plan-IDC.docx", alt: "Course Evaluation Plan cover and project resources page", caption: "Course Evaluation Plan: measure impact across all four Kirkpatrick levels" },
  { src: `${P}/job-aid.jpg`, url: "Job-Aid-IDC.docx", alt: "Job Aid template cover and step-by-step format page", caption: "Job Aid: step-by-step, checklist, decision flow, and AI prompt card formats" },
  { src: `${P}/lms-evaluation.jpg`, url: "LMS-Evaluation-IDC.docx", alt: "LMS Evaluation template cover and requirements table", caption: "LMS Evaluation: score up to three platforms against the same requirements" },
  { src: `${P}/elearning-evaluation.jpg`, url: "eLearning-Evaluation-IDC.docx", alt: "eLearning Tool Evaluation cover and requirements table", caption: "eLearning Tool Evaluation: compare authoring tools side by side before you buy" },
  { src: `${P}/learning-design-canvas.jpg`, url: "The-Learning-Design-Canvas.pptx", alt: "The Learning Design Canvas one-page planning template", caption: "The Learning Design Canvas: plan a learning experience on a single page" },
  { src: `${P}/course-roadmap.jpg`, url: "Course-Roadmap-Kit.pptx", alt: "Course Roadmap slide with a quarterly timeline", caption: "Course Roadmap Kit: show stakeholders where your course is headed" },
  { src: `${P}/learning-circle-kit.jpg`, url: "The-Learning-Circle-Template-Kit.pptx", alt: "The Learning Circle Framework diagram with Target, Create, and Launch phases", caption: "The Learning Circle Kit: target, create, and launch your learning strategy" },
]

const BUY_URL = "https://idcentral.thinkific.com/enroll/3772688?price_id=4729577"

export default function TemplatesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Hero
        title="Instructional Design Template Kit"
        subtitle="Everything you need to design, document, and deliver exceptional learning experiences — in one professional kit."
      />

      {/* What You Get With This Kit */}
      <section className="border-t border-edge bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Everything Included</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              What You Get With This Kit
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-copy-muted">
              One purchase covers it all. Here&rsquo;s exactly what&rsquo;s waiting for you.
            </p>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {kitIncludes.map((item, i) => (
              <ScrollReveal key={item.label} delay={(i % 3 + 1) as 1 | 2 | 3}>
                <div className="flex items-center gap-3 rounded-card border border-edge bg-surface p-4 shadow-card">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-glow)]">
                    <svg className="h-4 w-4 text-accent" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-sm font-bold text-heading">{item.label}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={1}>
            <div className="mt-12 flex flex-col items-center gap-4 rounded-card border border-edge bg-surface-2 p-10 text-center shadow-card">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Ready to Get Started?</p>
              <h3
                className="font-extrabold tracking-tight text-heading"
                style={{ fontSize: "clamp(20px,2.5vw,28px)", letterSpacing: "-0.04rem" }}
              >
                Dazzle like a pro — starting today.
              </h3>
              <p className="max-w-md text-sm font-medium leading-relaxed text-copy-muted">
                Everything your instructional design practice needs to look sharp, move fast, and deliver work you&rsquo;re proud of. One kit, unlimited use.
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-heading">$36</span>
                <span className="text-3xl font-extrabold text-copy-muted line-through opacity-50">$60</span>
                <span className="rounded-full bg-[var(--accent-glow)] px-2.5 py-0.5 text-xs font-bold text-accent">Save 40%</span>
              </div>
              <Link
                href={BUY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white btn-shadow hover:bg-accent-hover"
              >
                <svg className="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Buy Now
              </Link>
              <p className="text-xs text-copy-muted opacity-70">One-time payment &middot; Instant download &middot; Unlimited licensing &middot; Not for resale</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* All 13 Templates */}
      <section className="border-t border-edge py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">The Full Collection</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              All 13 Templates Included
            </h2>
            <p className="mt-4 text-base font-medium leading-relaxed text-copy-muted">
              One kit, every phase covered, now with AI planning built in. Here&rsquo;s exactly what you&rsquo;re getting.
            </p>
          </ScrollReveal>

          <div className="mt-10 space-y-4">
            {templates.map((template, i) => (
              <ScrollReveal key={template.name} delay={(i % 2 + 1) as 1 | 2}>
                <div className="flex items-start gap-4 rounded-card border border-edge bg-surface-2 p-5 shadow-card">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-glow)] text-sm font-extrabold tabular-nums text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-extrabold tracking-tight text-heading">{template.name}</h3>
                    <p
                      className="mt-1 text-sm font-medium leading-relaxed text-copy-muted"
                      dangerouslySetInnerHTML={{ __html: template.description }}
                    />
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Template Visual Preview */}
      <section className="border-t border-edge bg-surface py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">Template Preview</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              See What You&rsquo;re Getting
            </h2>
            <p className="mt-3 text-base font-medium leading-relaxed text-copy-muted">
              Every template is professionally designed, ready to use, and built around how instructional designers actually work. This is exactly what lands in your inbox the moment you purchase.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={1}>
            <div className="mt-8">
              <BundlePreviewCarousel slides={previewSlides} label="Preview of the templates included in the kit" />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className="border-t border-edge bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <p className="text-xs font-bold uppercase tracking-widest text-accent">What People Are Saying</p>
            <h2
              className="mt-2 font-extrabold tracking-tight text-heading"
              style={{ fontSize: "clamp(22px,3vw,34px)", letterSpacing: "-0.05rem" }}
            >
              Testimonials
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.name} delay={(i % 3 + 1) as 1 | 2 | 3} className="h-full">
                <div className="flex h-full flex-col rounded-card border border-edge bg-surface p-6 shadow-card">
                  <div className="mb-4">
                    <p className="text-sm font-extrabold tracking-wide text-accent">{t.name}</p>
                    <p className="mt-0.5 text-xs font-semibold text-copy-muted">{t.role}</p>
                  </div>
                  <div className="h-0.5 w-6 rounded bg-accent opacity-60" />
                  <p className="mt-4 flex-1 text-sm font-medium italic leading-relaxed text-copy-muted">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div className="mt-5">
                    <svg className="h-7 w-7 text-accent opacity-60" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final Buy CTA */}
      <section id="buy" className="border-t border-edge py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col items-center gap-4 rounded-card border border-edge bg-surface-2 p-10 text-center shadow-card">
              <p className="text-xs font-bold uppercase tracking-widest text-accent">Ready to Get Started?</p>
              <h2
                className="font-extrabold tracking-tight text-heading"
                style={{ fontSize: "clamp(20px,2.5vw,28px)", letterSpacing: "-0.04rem" }}
              >
                Dazzle like a pro — starting today.
              </h2>
              <p className="max-w-md text-sm font-medium leading-relaxed text-copy-muted">
                Everything your instructional design practice needs to look sharp, move fast, and deliver work you&rsquo;re proud of. One kit, unlimited use.
              </p>
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-extrabold tracking-tight text-heading">$36</span>
                <span className="text-3xl font-extrabold text-copy-muted line-through opacity-50">$60</span>
                <span className="rounded-full bg-[var(--accent-glow)] px-2.5 py-0.5 text-xs font-bold text-accent">Save 40%</span>
              </div>
              <Link
                href={BUY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white btn-shadow hover:bg-accent-hover"
              >
                <svg className="h-4 w-4 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Buy Now
              </Link>
              <p className="text-xs text-copy-muted opacity-70">One-time payment &middot; Instant download &middot; Unlimited licensing &middot; Not for resale</p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="border-t border-edge py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <BundleBanner />
          </ScrollReveal>
        </div>
      </section>
    </>
  )
}
