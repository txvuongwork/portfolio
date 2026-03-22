import type { FunctionComponent } from "react";
import { LeftSection, RightSection } from "./components";

export const HomePage: FunctionComponent = () => {
  return (
    <main className="bg-slate-900 text-slate-400 selection:bg-teal-300 selection:text-teal-900">
      <div className="mx-auto min-h-screen max-w-7xl px-6 py-12 font-sans md:px-12 md:py-16 lg:py-0 w-full grid grid-cols-1 lg:grid-cols-2">
        <LeftSection className="col-span-1 sticky top-24 h-[calc(100dvh-var(--spacing)*48)] flex flex-col justify-between" />
        <RightSection />
      </div>
    </main>
  );
};
