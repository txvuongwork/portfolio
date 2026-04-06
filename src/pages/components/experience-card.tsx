import type { TExperience } from "@/types";
import type { FunctionComponent } from "react";
import { Link } from "react-router";

type ExperienceCardProps = {
  experience: TExperience;
};

export const ExperienceCard: FunctionComponent<ExperienceCardProps> = ({
  experience,
}) => {
  return (
    <Link to={experience.url} target="_blank" className="w-full group relative">
      <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg duration-300" />

      <div className="w-full grid grid-cols-4 relative z-10">
        <div className="col-span-1">
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            {experience.time}
          </span>
        </div>
        <div className="col-span-3 relative z-10 flex flex-col gap-2">
          <h3 className="font-medium leading-tight text-slate-200 text-base group-hover:text-teal-300 duration-150">
            {`${experience.position} · ${experience.company}`}
          </h3>
          <p className="text-sm leading-normal">{experience.description}</p>
          <ul className="flex items-center gap-x-1.5 gap-y-2 flex-wrap">
            {experience.technologies.map((technology) => (
              <li
                key={technology}
                className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300"
              >
                {technology}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Link>
  );
};
