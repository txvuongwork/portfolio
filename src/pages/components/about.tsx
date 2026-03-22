import type { FunctionComponent, PropsWithChildren } from "react";
import { Link } from "react-router";

const HighlightedText: FunctionComponent<PropsWithChildren> = ({
  children,
}) => <span className="font-medium text-slate-200">{children}</span>;

interface LinkTextProps {
  url: string;
}

const LinkText: FunctionComponent<PropsWithChildren<LinkTextProps>> = ({
  children,
  url,
}) => (
  <Link
    to={url}
    target="_blank"
    className="font-medium text-slate-200 hover:text-teal-300 duration-150 transition-colors"
  >
    {children}
  </Link>
);

export const About: FunctionComponent = () => {
  return (
    <section id="about" className="space-y-4">
      <p>
        I'm a frontend developer who thrives on turning designs into polished,
        responsive web experiences. My core toolkit revolves around{" "}
        <HighlightedText>ReactJS, TypeScript, </HighlightedText>
        and <HighlightedText>TailwindCSS</HighlightedText>, and I care deeply
        about writing clean, reusable component architecture that scales well as
        products grow.
      </p>
      <p>
        For the past 2+ years, I've been working at{" "}
        <LinkText url="https://sparkminds.net/">SparkMinds</LinkText> — a
        startup environment in Ho Chi Minh City where I've had the chance to
        ship real features across multiple products. From building event
        management interfaces for{" "}
        <LinkText url="https://sparkminds.net/portfolio/social-event-platform/">
          Convilu
        </LinkText>{" "}
        to developing token locking flows and tier progression UIs for a{" "}
        <LinkText url="https://sparkminds.net/portfolio/tiered-loyalty-program-pop-vip/">
          Loyalty Program platform
        </LinkText>
        , I've learned to move fast while keeping code quality and user
        experience front and center.
      </p>
      <p>
        I graduated with a degree in Software Engineering from{" "}
        <LinkText url="https://www.uit.edu.vn/">UIT</LinkText> (University of
        Information Technology), which gave me solid foundations — but most of
        what shapes how I build today comes from hands-on problem-solving in
        fast-paced, agile teams. I enjoy diving into the details: getting
        spacing right, making interactions feel smooth, and ensuring things work
        well across every screen size.
      </p>
      <p>
        When I'm not coding, I'm usually exploring new frontend techniques,
        experimenting with CSS animations, or looking for ways to level up my
        craft.
      </p>
    </section>
  );
};
