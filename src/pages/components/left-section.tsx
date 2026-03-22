import {
  FacebookIcon,
  GithubIcon,
  GmailIcon,
  LinkedinIcon,
} from "@/components";
import { CONTACTS } from "@/constants";
import type { IconProps, TContact } from "@/types";
import type { FunctionComponent } from "react";
import { Link } from "react-router";

const icons: Record<TContact["key"], FunctionComponent<IconProps>> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  facebook: FacebookIcon,
  gmail: GmailIcon,
};

interface LeftSectionProps {
  className?: string;
}

export const LeftSection: FunctionComponent<LeftSectionProps> = ({
  className,
}) => (
  <div className={className}>
    <div>
      <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
        Truong Xuan Vuong
      </h1>
      <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
        Frontend Developer
      </h2>
      <p className="mt-4 max-w-md leading-normal">
        I build interactive, polished web interfaces with a sharp eye for detail
        and user experience.
      </p>
    </div>

    <ul className="flex items-center gap-5">
      {CONTACTS.map((contact) => {
        const Icon = icons[contact.key];

        return (
          <li key={contact.key}>
            <Link to={contact.url} target="_blank">
              <Icon className="size-6 text-slate-400 hover:text-teal-300 duration-150 transition-colors" />
            </Link>
          </li>
        );
      })}
    </ul>
  </div>
);
