import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated="December 23, 2026">
      <p>
        These Terms of Use govern your use of handsomepr.com and any content, guides or applications offered on it by{" "}
        {site.company} (&quot;we,&quot; &quot;us&quot; or &quot;our&quot;). By using this site you agree to these terms.
        If you do not agree, please do not use the site.
      </p>

      <h2>Eligibility</h2>
      <p>You must be at least 18 years old to use this site, apply for coaching or request our guides.</p>

      <h2>Coaching services</h2>
      <p>
        Coaching is offered by application only. Submitting an application does not guarantee acceptance. If you become
        a client, your program, price, payment terms, refund terms and any guarantee are set out in your separate
        coaching agreement, which controls if it conflicts with these terms.
      </p>

      <h2>Not medical advice</h2>
      <p>
        Everything on this site and in our coaching is for education and general fitness purposes only. It is not
        medical advice, diagnosis or treatment. Read our <a href="/disclaimer">Disclaimer</a> before acting on anything you
        learn here.
      </p>

      <h2>Results</h2>
      <p>
        Client results shown on this site are real but not typical. Results depend on your starting point, effort,
        consistency, genetics, sleep, stress and other factors outside our control. We do not promise that you will get
        the same results.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Give accurate information in your application and throughout coaching</li>
        <li>Consult a licensed physician before starting any new diet, training program, supplement or medication</li>
        <li>Stop exercising and seek medical help if you feel pain, dizziness or any warning sign</li>
        <li>Follow all laws that apply to you</li>
      </ul>

      <h2>Intellectual property</h2>
      <p>
        All content on this site, including text, videos, photos, graphics, guides and program materials, belongs to{" "}
        {site.company} or is used with permission. You may not copy, resell, share or publish it without our written
        permission.
      </p>

      <h2>Third party services</h2>
      <p>
        This site uses services such as Typeform, YouTube, Vimeo and scheduling tools. We are not responsible for those
        services, and your use of them is subject to their own terms.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent allowed by law, {site.company} is not liable for any injury, loss or damage that results
        from your use of this site, our guides or our coaching. You use them at your own risk. The site is provided
        &quot;as is&quot; without warranties of any kind.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms at any time. The date at the top shows when they were last changed.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the State of Texas.</p>

      <h2>Contact</h2>
      <p>
        Email: <a href="mailto:business@handsomepr.com">business@handsomepr.com</a>
        <br />
        Text or call: <a href={site.smsHref}>{site.phoneDisplay}</a>
      </p>
    </LegalPage>
  );
}
