import { EXPERIENCE } from "@/constants";
import type { FunctionComponent } from "react";
import { ExperienceCard } from "./experience-card";

export const Experience: FunctionComponent = () => {
  return (
    <div className="w-full space-y-6">
      {EXPERIENCE.map((experience, index) => (
        <ExperienceCard key={`experience-${index}`} experience={experience} />
      ))}
    </div>
  );
};
