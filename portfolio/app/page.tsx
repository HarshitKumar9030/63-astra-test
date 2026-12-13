import { WorkList, Marquee, FooterVideo } from "./showcase/interactions";
import { Feature } from "./showcase/feature";
import { ScrollMotion } from "./showcase/scroll";
import "./showcase/tokens.css";
import "./showcase/motion.css";
import Link from "next/link";
import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import Hero from "./hero";
import { articles, dateLabel } from "./articles";
import portrait from "../public/harshit-portrait.jpg";

const work = [
  ["Pier", "Shared files and context for AI agents", "getpier.dev"],
  ["Folioo", "Client proposals and presentations", "folioo.tech"],
  ["Precheck", "precheck.folioo.tech", "precheck.folioo.tech"],
  ["Extenpse", "Personal expense tracker", "extenpse-web.vercel.app"],
  ["EcoMitra", "Waste sorting game", "ecomitra.harshit.page"],
  ["Aniway", "Anime watchlist", "aniway.harshit.page"],
  ["PHISH//OUT", "Phishing awareness training", "phishout.folioo.tech"],
  ["Home Server", "Self-hosted server dashboard", "homeserver.harshit.page"],
  ["ScamCheck", "Website identity checks", "scamcheck.harshit.page"],
  ["Relay", "Hackathon commit tracker", "relay.harshit.page"],
  ["Metrics", "Web analytics", "metrics.harshit.page"],
  [
    "Little Gravity",
    "Weight across the solar system",
    "what-will-you-weight.vercel.app",
  ],
];
const socials = [
  ["GitHub", "github.com/harshitkumar9030"],
  ["LinkedIn", "www.linkedin.com/in/harshit-singh-44a029371/"],
  ["X", "x.com/OhHarshit"],
];

function project([name, description, url]: string[]) {
  return (
    <a className="row" href={"https://" + url} key={name}>
      <strong>{name}</strong>
      <span>{description}</span>
      <ArrowUpRight />
    </a>
  );
}

export default function Home() {
  return (
    <main>
      <ScrollMotion />
      <div id="top" className="reel">
        <Hero />
        <Feature pier />
        <Feature />
      </div>
      <div className="lower" id="archive">
        <div className="wrap">
          <section className="block-section" id="other-work">
            <h2>More work</h2>
            <WorkList>
              {work.slice(2, 6).map(project)}
              <details>
                <summary className="py-6 cursor-pointer hover:underline">
                  More projects (6)
                </summary>
                {work.slice(6).map(project)}
              </details>
            </WorkList>
          </section>
        </div>
        <Marquee>
          {[0, 1, 2].map((copy) => (
            <div className="articles" key={copy} aria-hidden={copy !== 0}>
              {articles.map(({ slug, date, title, image }) => (
                <Link
                  className="article-card"
                  tabIndex={copy === 0 ? 0 : -1}
                  key={slug}
                  href={"/scrawl/" + slug}
                >
                  <div className="thumb">
                    <Image alt="" src={image} fill sizes="360px" />
                  </div>
                  <div className="flex items-center justify-between">
                    <time dateTime={date}>{dateLabel(date)}</time>
                    <ArrowUpRight size={18} />
                  </div>
                  <strong>{title}</strong>
                </Link>
              ))}
            </div>
          ))}
        </Marquee>
        <div className="wrap">
          <section className="block-section" id="about">
            <h2>About</h2>
            <div>
              <div className="flex gap-8 items-start mb-14 max-sm:flex-col">
                <div className="photo">
                  <Image
                    src={portrait}
                    alt="Harshit Singh"
                    className="portrait w-40 aspect-[4/5] object-cover"
                  />
                  <svg
                    aria-hidden="true"
                    className="rays scribble"
                    viewBox="0 0 84 66"
                  >
                    <path
                      pathLength="1"
                      d="M22 55 Q12 49 3 48 M31 39 Q12 19 18 18 Q23 16 37 35 M51 29 L48 4 M66 33 Q71 20 80 16"
                    />
                  </svg>
                </div>
                <p className="text-2xl sm:text-3xl leading-tight tracking-tight">
                  I’m Harshit Singh. I was born in{" "}
                  <span className="annotation">
                    Aligarh
                    <svg
                      aria-hidden="true"
                      className="scribble"
                      viewBox="0 0 120 22"
                    >
                      <path
                        pathLength="1"
                        d="M3 14 Q62 -1 116 6 Q57 6 22 18 Q77 10 106 15"
                      />
                    </svg>
                  </span>
                  , India, and I’m studying AI at Zenith School of AI. I work
                  across the stack in TypeScript and use Rust for systems
                  projects. These days I’m building{" "}
                  <span className="annotation">
                    Folioo and Pier
                    <svg
                      aria-hidden="true"
                      className="scribble ring"
                      preserveAspectRatio="none"
                      viewBox="0 0 230 65"
                    >
                      <path
                        pathLength="1"
                        d="M196 13 C149 -1 4 4 5 35 C6 69 221 67 225 30 Q228 6 126 5"
                      />
                    </svg>
                  </span>
                  .
                </p>
              </div>
              {[
                ["Folioo", "Founder", "Nov 2026 – Present"],
                ["ArticulateX", "Creative Director", "Aug – Nov 2026"],
                ["Zenith School of AI", "B.Tech in AI", "2026 – 2030"],
              ].map(([name, role, dates]) => (
                <div className="row experience" key={name}>
                  <strong>{name}</strong>
                  <span>{role}</span>
                  <span>{dates}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
        <footer id="contact">
          <FooterVideo />
          <div className="wrap">
            <h2>Get in touch</h2>
            <a className="email" href="mailto:hey@harshit.page">
              hey@harshit.page
            </a>
            <div className="flex items-center gap-5 mt-14 text-sm">
              {socials.map(([name, url]) => (
                <a
                  className="flex items-center gap-1 hover:underline"
                  key={name}
                  href={"https://" + url}
                >
                  {name}
                  <ArrowUpRight size={15} />
                </a>
              ))}
              <a href="#top" className="ml-auto" aria-label="Back to top">
                <ArrowUp />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
