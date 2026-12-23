"use client";

import { useEffect, useRef } from "react";

import { trackLead } from "./tracking";

/** Inline Typeform that reports a Lead to the Meta Pixel when it is submitted. */
export function TypeformInline({ formId, title, className = "hp-embed" }: { formId: string; title: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let widget: { unmount: () => void } | undefined;
    let cancelled = false;
    import("@typeform/embed").then(({ createWidget }) => {
      if (cancelled || !box.current) return;
      widget = createWidget(formId, {
        container: box.current,
        height: "100%",
        width: "100%",
        inlineOnMobile: true,
        iframeProps: { title },
        onSubmit: () => trackLead(formId),
      });
    });
    return () => {
      cancelled = true;
      widget?.unmount();
    };
  }, [formId, title]);

  return <div className={className} ref={box} />;
}
