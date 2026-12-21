import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/metadata"
import ContentPage from "@/components/ui/ContentPage"

export const metadata: Metadata = generatePageMetadata({
  title: "ChatID Privacy Policy",
  description:
    "How the ChatID plugin by Instructional Design Central handles information when you use it in ChatGPT.",
  path: "/chatid-privacy-policy",
})

const h2 = "pt-4 text-xl font-bold text-heading"

export default function ChatIDPrivacyPolicyPage() {
  return (
    <ContentPage
      eyebrow="ChatID by IDC"
      title="ChatID Privacy Policy"
      subtitle="Last updated December 21, 2026"
    >
      <p>
        ChatID is a free instructional design plugin for ChatGPT, published by Instructional
        Design Central (&ldquo;IDC,&rdquo; &ldquo;we,&rdquo; or &ldquo;us&rdquo;). This policy
        explains what information ChatID handles and how. It applies only to the ChatID plugin.
      </p>

      <h2 className={h2}>Your conversations stay with ChatGPT</h2>
      <p>
        ChatID runs inside ChatGPT. Your conversations, uploaded files, and account details are
        processed by OpenAI under OpenAI&rsquo;s own privacy policy and your ChatGPT settings. IDC
        does not receive your ChatGPT account information or your full conversations.
      </p>

      <h2 className={h2}>What IDC receives</h2>
      <p>
        To look up instructional design frameworks, templates, and guides, ChatGPT may send a
        request to IDC&rsquo;s ChatID server. A request contains the name of the lookup and its
        input, such as a resource name (for example, &ldquo;addie&rdquo;) or a short search phrase
        that ChatGPT writes based on your question. Like any website, our hosting provider also
        records standard technical logs, such as the time of a request and the address of the
        server that sent it.
      </p>
      <p>
        ChatID does not ask for, and we do not want, personal or confidential information. Please
        do not include names, personal learner data, or confidential company details in your
        requests.
      </p>

      <h2 className={h2}>How we use it</h2>
      <p>
        We use request information only to answer the request, keep the service running and
        secure, and understand in aggregate which resources are useful so we can improve ChatID. We
        do not sell this information, use it for advertising, or use it to identify you.
      </p>

      <h2 className={h2}>Retention</h2>
      <p>
        ChatID does not store search phrases in a database. Technical logs are kept by our hosting
        provider for a limited period for operations and security, and are then deleted.
      </p>

      <h2 className={h2}>Children</h2>
      <p>
        ChatID is designed for adult professionals and is not directed to children under 13.
      </p>

      <h2 className={h2}>Changes</h2>
      <p>
        If we change how ChatID handles information, we will update this page and the date above.
      </p>

      <h2 className={h2}>Contact</h2>
      <p>
        Questions about this policy? Contact us at{" "}
        <Link href="/contactinstructionaldesigncentral" className="text-accent underline">
          https://www.instructionaldesigncentral.com/contactinstructionaldesigncentral
        </Link>
        .
      </p>
    </ContentPage>
  )
}
