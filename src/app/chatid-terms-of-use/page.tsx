import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/metadata"
import ContentPage from "@/components/ui/ContentPage"

export const metadata: Metadata = generatePageMetadata({
  title: "ChatID Terms of Use",
  description: "Terms for using the free ChatID instructional design plugin by Instructional Design Central.",
  path: "/chatid-terms-of-use",
})

const h2 = "pt-4 text-xl font-bold text-heading"

export default function ChatIDTermsPage() {
  return (
    <ContentPage eyebrow="ChatID by IDC" title="ChatID Terms of Use" subtitle="Last updated December 21, 2026">
      <p>
        These terms apply to ChatID, the free instructional design plugin for ChatGPT published by
        Instructional Design Central (&ldquo;IDC&rdquo;). By using ChatID, you agree to them. Your
        use of ChatGPT itself is governed by OpenAI&rsquo;s terms.
      </p>

      <h2 className={h2}>Free to use</h2>
      <p>
        ChatID is free. IDC may change, pause, or discontinue ChatID at any time.
      </p>

      <h2 className={h2}>AI-generated content</h2>
      <p>
        ChatID uses AI to draft content such as needs analyses, learning objectives, design
        documents, and evaluation plans. AI output can be incomplete or inaccurate. Review and
        verify everything ChatID produces, especially technical, legal, compliance, salary, and
        accessibility information, before you rely on it. ChatID does not provide legal or
        professional advice.
      </p>

      <h2 className={h2}>Your content</h2>
      <p>
        You are responsible for what you enter and how you use the results. Do not enter
        confidential, proprietary, or personal information you are not permitted to share. You may
        use the drafts ChatID helps you create in your own work.
      </p>

      <h2 className={h2}>IDC materials</h2>
      <p>
        IDC&rsquo;s frameworks, templates, and guides, including the Learning Circle Framework™ and
        Learning Design Canvas™, remain the property of Instructional Design Central. You may use
        them through ChatID for your own projects, but you may not copy or resell them as a
        product or service.
      </p>

      <h2 className={h2}>Acceptable use</h2>
      <p>
        Do not use ChatID to break the law, infringe others&rsquo; rights, or attempt to disrupt
        or misuse the service.
      </p>

      <h2 className={h2}>No warranty and limitation of liability</h2>
      <p>
        ChatID is provided &ldquo;as is,&rdquo; without warranties of any kind. To the fullest
        extent permitted by law, IDC is not liable for any damages arising from your use of
        ChatID.
      </p>

      <h2 className={h2}>Changes and contact</h2>
      <p>
        We may update these terms and will change the date above when we do. Questions? Contact us
        at{" "}
        <Link href="/contactinstructionaldesigncentral" className="text-accent underline">
          https://www.instructionaldesigncentral.com/contactinstructionaldesigncentral
        </Link>
        . See also the{" "}
        <Link href="/chatid-privacy-policy" className="text-accent underline">
          ChatID Privacy Policy
        </Link>
        .
      </p>
    </ContentPage>
  )
}
