"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
// @ts-ignore
import { Splide, SplideSlide } from "@splidejs/react-splide";
import "@splidejs/react-splide/css/core";
import "@splidejs/react-splide/css";

const PROJECTS = [
  {
    id: 1,
    name: "Database Provenance System",
    description: `A private space for anonymous writing, browser-side encryption, and thoughts that deserve somewhere safe to exist.`,
    link: "https://databaseprovenancesystem.netlify.app/",
    images: [
      "/assets/projects-screenshots/data-provenance/dps.png",
    ],
  },
  {
    id: 2,
    name: "Visualize",
    description: `A private space for anonymous writing, browser-side encryption, and thoughts that deserve somewhere safe to exist.`,
    link: "https://visualize-coral.vercel.app/",
    images: [
      "/assets/projects-screenshots/visualize/visualize.png",
    ],
  },
  {
    id: 3,
    name: "Lensify",
    description: `A focused steganography tool for hiding, extracting, and investigating information inside digital media.`,
    link: "https://lensify-gamma.vercel.app/",
    images: [
      "/assets/projects-screenshots/lensify/lensfy.png",
    ],
  },
  {
    id: 4,
    name: "Forensify",
    description: `A mobile digital forensic toolkit which check hashes, metadata, IoA/IoC and file analysis.`,
    link: "https://forensify.vercel.app/",
    images: [
      "/assets/projects-screenshots/forensify/forensify.png",
    ],
  },
  {
    id: 5,
    name: "Cybersecurity Roadmap",
    description: `A practical, community-driven path from fundamentals to hands-on cybersecurity technologies.`,
    link: "https://github.com/initchirag/beginners-cybersecurity-roadmap",
    images: [
      "/assets/projects-screenshots/cybersecurity-roadmap/bcg.png",
    ],
  },
];

function Page() {
  return (
    <>
      <div className="container mx-auto md:px-[50px] xl:px-[150px] text-zinc-300 h-full">
        <h1 className="text-4xl mt-[100px] mb-[50px]">All My Projects</h1>
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 place-content-around pb-20">
          {PROJECTS.map((project) => (
            <li
              className="w-[300px] h-[400px] border-[.5px] rounded-md border-zinc-700 bg-black/40 overflow-hidden hover:border-zinc-500 transition-colors"
              key={project.id}
            >
              <div className="h-[200px] bg-zinc-900/50">
                {project.images.length > 0 ? (
                  <Splide
                    options={{
                      type: "loop",
                      interval: 3000,
                      autoplay: true,
                      speed: 2000,
                      perMove: 1,
                      rewind: true,
                      easing: "cubic-bezier(0.25, 1, 0.5, 1)",
                      arrows: false,
                    }}
                    aria-label={`${project.name} Screenshots`}
                  >
                    {project.images.map((image) => (
                      <SplideSlide key={image}>
                        <Image
                          src={image}
                          alt={project.name}
                          className="w-[300px] h-[200px] object-cover"
                          width={300}
                          height={200}
                        />
                      </SplideSlide>
                    ))}
                  </Splide>
                ) : (
                  <div className="w-full h-full flex justify-center items-center text-zinc-600 text-sm">
                    No image
                  </div>
                )}
              </div>
              <div className="p-5 flex flex-col justify-between h-[200px]">
                <div>
                  <h2 className="text-lg font-semibold text-white mb-2 line-clamp-1">{project.name}</h2>
                  <p className="text-xs text-zinc-400 line-clamp-4 leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <Link
                  href={project.link}
                  target="_blank"
                  className="text-xs text-blue-400 hover:text-blue-300 mt-4 inline-block font-mono bg-blue-500/10 px-3 py-1.5 rounded-md w-fit border border-blue-500/20"
                >
                  View Project →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Page;
