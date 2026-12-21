'use client';

import React from 'react';
import Image from 'next/image';
import {
  programmingLanguages,
  toolsLibrariesFrameworks,
  expertiseDomains
} from '@/app/data/skills';
import Link from 'next/link';
import { useAppDispatch } from '@/app/rtk-base/store';
import { openMenu } from '@/app/rtk-base/slices/menuSlice';

function About() {
  const dispatch = useAppDispatch();
  return (
    <>
      <div className="py-10 flex flex-col min-h-screen">
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="brand text-2xl font-bold text-black dark:text-zinc-50">
            /about-me
          </div>
          <div className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 dark:text-zinc-500">
            Last Updated: 21/12/2026
          </div>
        </div>
        <div className="text-gray-600 dark:text-gray-400 leading-relaxed text-base">
          <div className="relative w-[150px] aspect-square float-left mr-6 mb-6">
            <Image
              src="/_/me.jpg"
              alt="Andrew Okpainmo"
              fill
              className="object-cover rounded-2xl shadow-lg border border-zinc-200 dark:border-zinc-800"
            />
          </div>

          <p className="mb-6">
            Driven by a deep-seated curiosity for emerging technologies and a
            strong itch for entrepreneurship, I spent a good chunk of the last
            couple years making passionate attempts at founding and building
            startups. With multiple 'failures' and priceless lessons learned, I
            pivoted and founded Zed Labs - a creative digital agency delivering
            software and other services to clients. In just about 2 years, we've
            worked on some interesting projects across e-commerce, health-tech
            and ed-tech.{' '}
            {/*Two notable
            case-studies are{' '}
            <Link
              href="/blog/categories/project-stories/how-we-built-the-king-of-pi-mall-blockchain-ecommerce-project"
              className="italic underline underline-offset-4 text-zinc-900 dark:text-zinc-100"
            >
              this blockchain e-commerce project
            </Link>
            , and{' '}
            <Link
              href="/blog/categories/project-stories/building-private-practice"
              className="italic underline underline-offset-4 text-zinc-900 dark:text-zinc-100"
            >
              this other client project called &quot;Private Practice&quot;.
            </Link> */}
          </p>
          <p className="mb-6">
            Thanks to years of valuable experiences marked by leadership and
            keeping up with new technologies(intentionally optimizing my career
            to enable me deliver efficiently across the entire software
            development life-cycle), I excel and specialize in leading teams -
            spearheading the delivery of world-class software from ideation, to
            architecture and design-direction, full-stack development, to
            Cloud/Ops/Infrastructure and product leadership.
          </p>
          <p className="mb-6">
            Strongly goal-oriented, I'm almost always working toward something -
            whether learning a new technology, building a project, working on a
            new idea, or just crushing a problem worth solving. <br /> The last
            couple months have seen me contribute quite immensely to the Cloud,
            Ops, and Infrastructure engineering ecosystem thanks to two of my
            latest ventures:{' '}
            <Link
              href="https://xopsmaestros.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="italic underline underline-offset-4 text-zinc-900 dark:text-zinc-100"
            >
              XOps Maestros
            </Link>{' '}
            - the professional network for Cloud, Ops, and Infrastructure
            engineers in the AI era, and{' '}
            <Link
              href="https://vertuex.xopsmaestros.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="italic underline underline-offset-4 text-zinc-900 dark:text-zinc-100"
            >
              Vertuex
            </Link>
            .
            <br />
            <br /> Most lately, I also got working on The Real Unicorns(TRU) - a
            special project I've concealed for quite some time now. The Real
            Unicorns(TRU), is a purpose-driven Venture Capital and founder
            support organization aimed at driving local and domestic innovations
            by ONLY supporting founders/builders from disadvantaged regions of
            the globe. It serves as a base to help me deploy every possible
            assistance, and all the startup and product engineering experience
            gained over the past years in supporting local founders who are
            currently navigating the difficult paths of building and shipping
            tech-driven solutions from their disadvantaged side of the world.
            Our core mission with The Real Unicorns, is to accelerate
            tech-driven impacts in towns and secondary cities globally.
            <br />
            <br /> For now, I mainly work as a fractional Chief Technology
            Officer - leading engineering across my startup ventures while
            seeking out my next &apos;big&apos; challenge in a new role. <br />
            <br /> About Artificial Intelligence, I think it's cool - absolutely
            the biggest thing the tech world has ever seen. I build AI systems,
            and I actively utilize AI in my engineering workflows and day-to-day
            processes, but I unfortunately do not believe AI is ever going to
            make 'real' software engineers obsolete.
          </p>
          <p className="mb-6">
            Thank you for taking the time to go through my profile. I&apos;m
            always open to connecting with like-minded individuals, so feel free
            to reach out.
          </p>
          <div className="mb-6 text-gray-600 dark:text-gray-400">
            Up next, you can:
            <ul className="mt-4 flex flex-col gap-y-3 list-none text-base">
              <li className="flex items-start gap-3 group">
                <span className="mt-2.5 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 transition-colors" />
                <Link
                  href="#projects"
                  className="italic underline underline-offset-4 text-zinc-900 dark:text-zinc-100 hover:text-black dark:hover:text-white transition-colors"
                >
                  check out my projects
                </Link>
              </li>
              <li className="flex items-start gap-3 group">
                <span className="mt-2.5 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 transition-colors" />
                <Link
                  href="/blog"
                  className="italic underline underline-offset-4 text-zinc-900 dark:text-zinc-100 hover:text-black dark:hover:text-white transition-colors"
                >
                  read posts from my blog
                </Link>
              </li>
              <li className="flex items-start gap-3 group">
                <span className="mt-2.5 h-1 w-1 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 transition-colors" />
                <button
                  type="button"
                  onClick={() => dispatch(openMenu())}
                  className="italic underline underline-offset-4 text-zinc-900 dark:text-zinc-100 hover:text-black dark:hover:text-white transition-all cursor-pointer text-left p-0 bg-transparent border-none outline-none appearance-none"
                >
                  explore my core R&amp;D efforts in blockchain/web3
                </button>
              </li>
            </ul>
          </div>
          <p className="mb-6">
            Also, just below is an array of my skills and expertise domains. Do
            check them out to learn more about me.
          </p>
          <p>Cheers!</p>
        </div>

        <div className="border-b border-zinc-200 dark:border-zinc-800 my-10"></div>

        <div className="space-y-10">
          <div>
            <h3 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 mb-4 uppercase tracking-[0.2em]">
              Programming Languages
            </h3>
            <div className="flex flex-wrap gap-2">
              {programmingLanguages.map((skill) => (
                <div
                  key={skill}
                  className="px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 text-gray-700 dark:text-zinc-300 text-sm hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 mb-4 uppercase tracking-[0.2em]">
              Tools, Libraries & Frameworks
            </h3>
            <div className="flex flex-wrap gap-2">
              {toolsLibrariesFrameworks.map((skill) => (
                <div
                  key={skill}
                  className="px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 text-gray-700 dark:text-zinc-300 text-sm hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                >
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[10px] font-bold text-zinc-400 dark:text-zinc-500 mb-4 uppercase tracking-[0.2em]">
              Domains
            </h3>
            <div className="flex flex-wrap gap-2">
              {expertiseDomains.map((each) => (
                <div
                  key={each}
                  className="px-4 py-1.5 rounded-full border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800/50 text-gray-700 dark:text-zinc-300 text-sm hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                >
                  {each}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default About;
