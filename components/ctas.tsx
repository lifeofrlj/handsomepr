import { ArrowRight, ChatCircleText } from "@phosphor-icons/react/dist/ssr";

import { site } from "@/lib/site";

import { TypeformButton } from "./typeform-button";

export function ApplyCta({ label = "Apply Now" }: { label?: string }) {
  return (
    <TypeformButton className="hp-cta-apply" formId={site.applyFormId} href={site.applyHref}>
      {label}
      <ArrowRight aria-hidden size={18} weight="bold" />
    </TypeformButton>
  );
}

/** Apply button that sends visitors to the VSL page first. */
export function VslApplyCta({ label = "Apply Now" }: { label?: string }) {
  return (
    <a className="hp-cta-apply" href="/vsl">
      {label}
      <ArrowRight aria-hidden size={18} weight="bold" />
    </a>
  );
}

/** Scrolls to the application under the VSL. Used on the ad landing page. */
export function ScrollCta({ label = "Start your transformation" }: { label?: string }) {
  return (
    <a className="hp-cta-apply" href="#apply-form">
      {label}
      <ArrowRight aria-hidden size={18} weight="bold" />
    </a>
  );
}

export function PlaybookCta({ label = "Get the free playbook" }: { label?: string }) {
  return (
    <a className="hp-cta-playbook" href="/playbook">
      {label}
    </a>
  );
}

export function PlaybookFormCta() {
  return (
    <TypeformButton className="hp-cta-apply" formId={site.playbookFormId} href={site.playbookHref}>
      Send me the playbook
      <ArrowRight aria-hidden size={18} weight="bold" />
    </TypeformButton>
  );
}

export function CheatSheetCta({ label = "Click here" }: { label?: string }) {
  return (
    <TypeformButton className="hp-cta-apply" formId={site.cheatSheetFormId} href={site.cheatSheetHref}>
      {label}
      <ArrowRight aria-hidden size={18} weight="bold" />
    </TypeformButton>
  );
}

export function PlaybookCardCta({ label = "Click here" }: { label?: string }) {
  return (
    <TypeformButton className="hp-cta-apply" formId={site.playbookFormId} href={site.playbookHref}>
      {label}
      <ArrowRight aria-hidden size={18} weight="bold" />
    </TypeformButton>
  );
}

export function MerrittCta({ label = "Send me the full story" }: { label?: string }) {
  return (
    <TypeformButton className="hp-cta-apply" formId={site.merrittFormId} href={site.merrittHref}>
      {label}
      <ArrowRight aria-hidden size={18} weight="bold" />
    </TypeformButton>
  );
}

export function TextMe() {
  return (
    <a className="hp-textme" href={site.smsHref}>
      <ChatCircleText aria-hidden size={20} weight="bold" />
      <span>
        Text me <b>{site.phoneDisplay}</b>
      </span>
    </a>
  );
}
