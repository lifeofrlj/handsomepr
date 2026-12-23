import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Disclaimer" };

export default function DisclaimerPage() {
  return (
    <LegalPage title="Disclaimer" updated="December 23, 2026">
      <h2>Not medical advice</h2>
      <p>
        {site.company} provides fitness coaching and education only. We are not doctors, and nothing on this site, in our
        guides, videos, messages or coaching is medical advice, diagnosis or treatment. Always talk with a licensed
        physician before starting or changing any diet, exercise program, supplement, hormone, peptide or medication,
        and before acting on bloodwork results.
      </p>

      <h2>Results are not typical</h2>
      <p>
        The transformations, numbers and testimonials on this site come from real clients, shared with their
        permission. They are not typical and they are not a promise of what you will achieve. Every person is different,
        and results depend on starting point, effort, consistency, genetics, sleep, stress, age, health and other
        factors. Timeframes shown are what those individual clients achieved.
      </p>

      <h2>Testimonials</h2>
      <p>
        Testimonials reflect the honest experiences and opinions of individual clients.
      </p>

      <h2>Exercise risk</h2>
      <p>
        Exercise and changes to your diet carry risk of injury or health problems. By following any program or advice
        from {site.company}, you accept that risk and agree that you are responsible for your own health and safety.
      </p>

      <h2>Media features</h2>
      <p>
        References to media coverage, including CNN, mean that Ryan Johnson appeared in that coverage. They are not an
        endorsement of {site.company} by that outlet.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this disclaimer: <a href="mailto:business@handsomepr.com">business@handsomepr.com</a>
      </p>
    </LegalPage>
  );
}
