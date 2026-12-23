import { site } from "@/lib/site";

import { Wordmark } from "./nav";
import { TypeformButton } from "./typeform-button";

export function Footer({ minimal = false, landing = false }: { minimal?: boolean; landing?: boolean }) {
  return (
    <footer className="hp-footer">
      <div className="hp-footer__row">
        <Wordmark link={!landing} />
        {(minimal || landing) && (
          <div className="hp-footer__links">
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/disclaimer">Disclaimer</a>
          </div>
        )}
        {!minimal && !landing && (
        <div className="hp-footer__links">
          <a href="/playbook">Playbook</a>
          <TypeformButton formId={site.applyFormId} href={site.applyHref}>
            Apply
          </TypeformButton>
          <a href={site.instagram} rel="noopener" target="_blank">
            Instagram
          </a>
          <a href={site.smsHref}>Text {site.phoneDisplay}</a>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy Policy</a>
          <a href="/disclaimer">Disclaimer</a>
        </div>
        )}
      </div>
      <span>© 2026 {site.company}. Faith. Discipline. Transformation.</span>
    </footer>
  );
}
