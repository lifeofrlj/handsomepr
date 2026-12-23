"use client";

import Script from "next/script";

import { site } from "@/lib/site";

type Fbq = (...args: unknown[]) => void;

/** Fire a Meta Pixel event if the pixel is installed. */
export function trackMeta(event: string, data?: Record<string, unknown>) {
  const fbq = (window as unknown as { fbq?: Fbq }).fbq;
  if (fbq) fbq("track", event, data);
}

/** Call when someone submits the coaching application. */
export function trackLead(formId: string) {
  trackMeta("Lead", { content_name: formId === site.applyFormId ? "Coaching application" : formId });
}

/** Meta Pixel and Microsoft Clarity. Each loads only once its ID is set in lib/site.ts. */
export function Tracking() {
  return (
    <>
      {site.metaPixelId && (
        <>
          <Script id="meta-pixel" strategy="afterInteractive">{`
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${site.metaPixelId}');
fbq('track', 'PageView');`}</Script>
          <noscript>
            <img
              alt=""
              height="1"
              src={`https://www.facebook.com/tr?id=${site.metaPixelId}&ev=PageView&noscript=1`}
              style={{ display: "none" }}
              width="1"
            />
          </noscript>
        </>
      )}
      {site.clarityId && (
        <Script id="ms-clarity" strategy="afterInteractive">{`
(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window, document, "clarity", "script", "${site.clarityId}");`}</Script>
      )}
    </>
  );
}
