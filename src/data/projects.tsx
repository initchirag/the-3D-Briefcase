import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";
import { RiNextjsFill, RiNodejsFill, RiReactjsFill } from "react-icons/ri";
import {
  SiDotnet,
  SiExpress,
  SiLaravel,
  SiMongodb,
  SiPostgresql,
  SiPython,
  SiRedis,
  SiSocketdotio,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
  SiBootstrap,

} from "react-icons/si";
import { TbDeviceMobileCode } from "react-icons/tb";
const BASE_PATH = "/assets/projects-screenshots";

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
const PROJECT_SKILLS = {
  react: {
    title: "React",
    bg: "black",
    fg: "white",
    icon: <RiReactjsFill />,
  },
  reactNative: {
    title: "React Native",
    bg: "black",
    fg: "white",
    icon: <TbDeviceMobileCode />,
  },
  next: {
    title: "Next.js",
    bg: "black",
    fg: "white",
    icon: <RiNextjsFill />,
  },
  node: {
    title: "Node.js",
    bg: "black",
    fg: "white",
    icon: <RiNodejsFill />,
  },
  express: {
    title: "Express.js",
    bg: "black",
    fg: "white",
    icon: <SiExpress />,
  },
  mongo: {
    title: "MongoDB",
    bg: "black",
    fg: "white",
    icon: <SiMongodb />,
  },
  postgres: {
    title: "PostgreSQL",
    bg: "black",
    fg: "white",
    icon: <SiPostgresql />,
  },
  socketio: {
    title: "Socket.io",
    bg: "black",
    fg: "white",
    icon: <SiSocketdotio />,
  },
  redis: {
    title: "Redis",
    bg: "black",
    fg: "white",
    icon: <SiRedis />,
  },
  dotnet: {
    title: ".NET Core",
    bg: "black",
    fg: "white",
    icon: <SiDotnet />,
  },
  python: {
    title: "Python",
    bg: "black",
    fg: "white",
    icon: <SiPython />,
  },
  sqlite: {
    title: "SQLite",
    bg: "black",
    fg: "white",
    icon: <SiSqlite />,
  },
  laravel: {
    title: "Laravel",
    bg: "black",
    fg: "white",
    icon: <SiLaravel />,
  },
  bootstrap: {
    title: "Bootstrap",
    bg: "black",
    fg: "white",
    icon: <SiBootstrap />,
  },
  tailwind: {
    title: "Tailwind CSS",
    bg: "black",
    fg: "white",
    icon: <SiTailwindcss />,
  },
  ts: {
    title: "TypeScript",
    bg: "black",
    fg: "white",
    icon: <SiTypescript />,
  },
  signalr: {
    title: "SignalR",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>S</strong>R
      </span>
    ),
  },
  webrtc: {
    title: "WebRTC",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>W</strong>RTC
      </span>
    ),
  },
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  content: React.ReactNode | any;
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    id: "data-provenance",
    category: "Data Tracking",
    title: "Database Provenance System",
    src: "/assets/projects-screenshots/data-provenance/dps.svg",
    screenshots: ["dps.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express],
    },
    live: "https://visualize-coral.vercel.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Data lineage and trust tracking
          </TypographyP>
          <TypographyP className="font-mono">
            A platform for tracking data lineage, monitoring transformations, and ensuring traceability across modern data systems.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Traceability</TypographyH3>
          <p className="font-mono mb-2">
            Helps teams track where data comes from, how it moves, and how it changes across a system with visual clarity.
          </p>
          <SlideShow images={[`${BASE_PATH}/data-provenance/dps.svg`]} />
        </div>
      );
    },
  },
  {
    id: "visualize",
    category: "Private Notebook",
    title: "Visualize",
    src: "/assets/projects-screenshots/visualize/visualize.svg",
    screenshots: ["visualize.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.express, PROJECT_SKILLS.mongo],
    },
    live: "https://visualize-coral.vercel.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Private writing space
          </TypographyP>
          <TypographyP className="font-mono">
            A browser-based note-taking experience focused on secure thoughts, privacy, and anonymous writing without exposing identity.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Secure by design</TypographyH3>
          <p className="font-mono mb-2">
            Built with a privacy-first experience, browser-side encryption, and a clean UI designed for personal reflection.
          </p>
          <SlideShow images={[`${BASE_PATH}/visualize/visualize.svg`]} />
        </div>
      );
    },
  },
  {
    id: "lensify",
    category: "Steganography",
    title: "Lensify",
    src: "/assets/projects-screenshots/lensify/lensfy.svg",
    screenshots: ["lensfy.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.python],
    },
    live: "https://lensify-gamma.vercel.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Steganography analyzer
          </TypographyP>
          <TypographyP className="font-mono">
            A focused steganography tool for analyzing hidden content inside image carriers and assisting with forensic investigation workflows.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Image intelligence</TypographyH3>
          <p className="font-mono mb-2">
            Moves from encoded image to evidence with a streamlined browser experience and a practical analysis workflow.
          </p>
          <SlideShow images={[`${BASE_PATH}/lensify/lensfy.svg`]} />
        </div>
      );
    },
  },
  {
    id: "forensify",
    category: "Digital Forensics",
    title: "Forensify",
    src: "/assets/projects-screenshots/forensify/forensify.svg",
    screenshots: ["forensify.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.ts],
      backend: [PROJECT_SKILLS.python, PROJECT_SKILLS.dotnet],
    },
    live: "https://forensify.vercel.app/",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            File analysis toolkit
          </TypographyP>
          <TypographyP className="font-mono">
            A browser-based digital forensics workspace for file hashing, metadata extraction, and threat-oriented artifact review.
          </TypographyP>
          <ProjectsLinks live={this.live} />
          <TypographyH3 className="my-4 mt-8">Artifact review</TypographyH3>
          <p className="font-mono mb-2">
            Helps examine suspicious files, extract metadata, and flag signs of compromise in a structured workflow.
          </p>
          <SlideShow images={[`${BASE_PATH}/forensify/forensify.svg`]} />
        </div>
      );
    },
  },
  {
    id: "beginners-cybersecurity-roadmap",
    category: "Cybersecurity",
    title: "Beginners Cybersecurity Roadmap",
    src: "/assets/projects-screenshots/cybersecurity-roadmap/bcg.svg",
    screenshots: ["bcg.svg"],
    skills: {
      frontend: [PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [],
    },
    github: "https://github.com/initchirag/beginners-cybersecurity-roadmap",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            Beginner to advanced learning path
          </TypographyP>
          <TypographyP className="font-mono">
            A practical cybersecurity roadmap covering fundamentals, labs, tools, and a clear path from beginner knowledge to applied security skills.
          </TypographyP>
          <ProjectsLinks repo={this.github} />
          <TypographyH3 className="my-4 mt-8">Learning roadmap</TypographyH3>
          <p className="font-mono mb-2">
            Designed to structure the learning journey with a clear roadmap from fundamentals to hands-on practice and specialization.
          </p>
          <SlideShow images={[`${BASE_PATH}/cybersecurity-roadmap/bcg.svg`]} />
        </div>
      );
    },
  },
];
export default projects;
