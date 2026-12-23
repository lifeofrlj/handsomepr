import type { ReactNode } from "react";

import { Footer } from "./footer";
import { LogoBar } from "./nav";

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: ReactNode }) {
  return (
    <>
      <LogoBar />
      <main className="hp-legal">
        <h1>{title}</h1>
        <p className="hp-legal__date">Last updated {updated}</p>
        {children}
      </main>
      <Footer minimal />
    </>
  );
}
