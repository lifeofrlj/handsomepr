import type { Metadata } from "next";

import { Footer } from "@/components/footer";
import { LogoBar } from "@/components/nav";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Team Handsome PR collects, uses and protects your information.",
};

const updated = "December 23, 2026";

export default function PrivacyPage() {
  return (
    <>
      <LogoBar />
      <main className="hp-legal">
        <h1>Privacy Policy</h1>
        <p className="hp-legal__date">Last updated {updated}</p>

        <p>
          This Privacy Policy explains how {site.company} (&quot;we,&quot; &quot;us&quot; or &quot;our&quot;) collects,
          uses and protects information when you visit handsomepr.com, apply for coaching, request one of our free guides
          or contact us. By using this site you agree to this policy.
        </p>

        <h2>Information we collect</h2>
        <ul>
          <li>
            <b>Information you give us.</b> When you fill out an application or request a guide, we collect what you
            enter, such as your name, email address, phone number, age, country and your answers about your goals,
            training history and schedule.
          </li>
          <li>
            <b>Call bookings.</b> If you book a call, we receive the time you choose and the contact details you enter in
            the scheduling tool.
          </li>
          <li>
            <b>Messages.</b> If you text or email us, we keep those conversations so we can reply and support you.
          </li>
          <li>
            <b>Usage data.</b> We use website analytics to understand how visitors use the site. This includes the Meta
            Pixel, which tells Meta when someone visits a page or submits an application so we can measure and improve
            our ads, and Microsoft Clarity, which records how visitors scroll and click so we can improve the site.
            These tools may use cookies and collect information such as your device, browser and pages viewed. You can
            limit ad tracking in your Facebook ad settings and your browser settings.
          </li>
        </ul>

        <h2>How we use your information</h2>
        <ul>
          <li>To review your application and decide whether coaching is a good fit</li>
          <li>To send you the guide or resource you requested</li>
          <li>To contact you about your application, your call and our coaching programs</li>
          <li>To deliver coaching if you become a client</li>
          <li>To improve our website, content and advertising</li>
          <li>To meet legal, tax and accounting obligations</li>
        </ul>

        <h2>Text messages</h2>
        <p>
          If you give us your phone number, you agree that we may text you about your request, your application and our
          coaching programs. Message frequency varies. Message and data rates may apply. Reply STOP at any time to stop
          receiving texts, or HELP for help. Consent to receive texts is not a condition of any purchase.{" "}
          <b>
            We do not sell, rent or share your mobile number or text messaging consent with third parties for their own
            marketing purposes.
          </b>
        </p>

        <h2>How we share information</h2>
        <p>
          We do not sell your personal information. We share it only with service providers that help us run our
          business, such as our form, scheduling, email, texting, video, payment and website hosting providers, and only
          so they can perform those services for us. We may also share information if required by law or to protect our
          rights.
        </p>

        <h2>Third party content</h2>
        <p>
          Our pages include videos hosted by YouTube and Vimeo and forms hosted by Typeform. Those services may collect
          information under their own privacy policies when you interact with them.
        </p>

        <h2>Health information</h2>
        <p>
          You may choose to share information about your health, training or bloodwork with us. We use it only to
          coach you and keep it confidential. {site.company} provides coaching and education only, not medical advice,
          diagnosis or treatment. Always work with a licensed physician for medical decisions.
        </p>

        <h2>How long we keep information</h2>
        <p>
          We keep your information for as long as we need it for the purposes above, or as required by law. You can ask
          us to delete it at any time.
        </p>

        <h2>Your choices and rights</h2>
        <p>
          You can ask to see, correct or delete the personal information we hold about you, and you can opt out of
          marketing texts and emails at any time. Depending on where you live, you may have additional rights under local
          law. To make a request, contact us using the details below.
        </p>

        <h2>Security</h2>
        <p>
          We use reasonable measures to protect your information. No method of storing or sending data online is
          completely secure, so we cannot guarantee absolute security.
        </p>

        <h2>Children</h2>
        <p>
          This site and our coaching are intended for adults 18 and older. We do not knowingly collect information from
          anyone under 18.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The date at the top shows when it was last changed.
        </p>

        <h2>Contact us</h2>
        <p>
          {site.company}
          <br />
          Email: <a href="mailto:business@handsomepr.com">business@handsomepr.com</a>
          <br />
          Text or call: <a href={site.smsHref}>{site.phoneDisplay}</a>
        </p>
      </main>
      <Footer minimal />
    </>
  );
}
