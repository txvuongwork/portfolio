import type { FunctionComponent } from "react";
import { About } from "./about";
import { Experience } from "./experience";

export const RightSection: FunctionComponent = () => {
  return (
    <div className="col-span-1 py-24 space-y-16 md:space-y-24 lg:space-y-36">
      <About />
      <Experience />
    </div>
  );
};
