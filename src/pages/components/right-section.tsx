import type { FunctionComponent } from "react";
import { About } from "./about";

export const RightSection: FunctionComponent = () => {
  return (
    <div className="col-span-1 py-24">
      <About />
    </div>
  );
};
