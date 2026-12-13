import { ArrowUpRight } from "lucide-react";
import Product from "./examples/products";

export function Feature({ pier = false }: { pier?: boolean }) {
  const name = pier ? "Pier" : "Folioo";
  const domain = pier ? "getpier.dev" : "folioo.tech";
  return (
    <>
      <div className="marker" id={pier ? "work" : "folioo"} />
      <section
        className={pier ? "feature sky" : "feature blossom"}
        aria-label={name}
      >
        <svg
          aria-hidden="true"
          className="current"
          viewBox="0 0 1400 800"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id={name} x1="0" x2=".14" y1="0" y2="1">
              <stop stopColor="white" stopOpacity=".9" />
              <stop offset=".4" stopColor="currentColor" stopOpacity=".38" />
              <stop offset="1" stopColor="currentColor" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#${name})`}
            d="M-200 530 C 330 930 500 55 1040 300 S 1580 240 1800 0 V1100 H-200Z"
          />
          <path
            fill={`url(#${name})`}
            d="M-200 610 C 310 180 680 980 1120 410 S 1420 220 1800 180 V1100 H-200Z"
          />
        </svg>
        <div className="wrap feature-layout">
          <div className="feature-copy">
            <div className="index">
              Selected work &nbsp; / &nbsp; {pier ? "01" : "02"}
            </div>
            <h2>{name}</h2>
            <p>
              {pier
                ? "A shared workspace for AI agents. Drop in a file once and each agent can pick up where the last one left off."
                : "A proposal workspace for freelancers. Turn a client brief into a presentation, then share it with one link."}
            </p>
            <a href={"https://" + domain}>
              Visit {name}
              <ArrowUpRight size={19} />
            </a>
          </div>
          <div className="artwork" aria-hidden="true">
            <div className="product">
              <Product pier={pier} />
            </div>
          </div>
        </div>
      </section>
      <div className="hold" aria-hidden="true" />
    </>
  );
}
