import { FactsTable } from "./FactsTable";
import { aboutParagraphs, aboutSource, knowledgeFacts } from "@/data/portfolio";

/** Right column of the result body: "About" heading, description, facts table. */
export function AboutSection() {
  return (
    <section aria-labelledby="about-heading">
      <h2 id="about-heading" className="text-[20px] font-normal text-[#e8eaed]">
        About
      </h2>

      {/* Rendered as one continuous paragraph — matches the original single-block
          density so the section doesn't grow taller than the layout expects. */}
      <p className="mt-3 text-[14px] leading-relaxed text-[#bdc1c6]">
        {aboutParagraphs.join(" ")}{" "}
        <a
          href={aboutSource.href}
          target="_blank"
          rel="noreferrer"
          className="text-[#8ab4f8] hover:underline"
        >
          {aboutSource.label}
        </a>
      </p>

      <div className="mt-4">
        <FactsTable facts={knowledgeFacts} />
      </div>
    </section>
  );
}
