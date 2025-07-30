import React, { type JSX } from "react";
import type {
  ContentItem,
  ParagraphContent,
  Section,
} from "../types/TermsConditionTypes";
import { termsData } from "../data/TermsConditonData";

// --- Helper Component: ParagraphRenderer ---
// Renders a paragraph with mixed text and link content
const ParagraphRenderer: React.FC<{ content: ContentItem[] }> = ({
  content,
}) => {
  return (
    <p className="mb-4 text-gray-300">
      {content.map((item, index) => (
        <React.Fragment key={index}>
          {item.type === "text" ? (
            item.value
          ) : (
            <a
              href={item.href}
              className="text-blue-400 hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              {item.value}
            </a>
          )}
        </React.Fragment>
      ))}
    </p>
  );
};

// --- Recursive Component: SectionRenderer ---
// Renders a section or subsection, handling nested lists and headings
const SectionRenderer: React.FC<{
  section: Section;
  sectionIndex: number;
  itemIndex?: number[];
}> = ({ section, sectionIndex, itemIndex = [] }) => {
  const currentNumbering = [...itemIndex, sectionIndex + 1];
  const displayTitle = section.title;

  const HeadingTag = `h${Math.min(
    section.level + 1,
    6
  )}` as keyof JSX.IntrinsicElements; // h2, h3, h4, etc. up to h6

  return (
    <li className="mb-6">
      {displayTitle && (
        <HeadingTag
          className={`
          font-bold mb-4 ${section.level === 1 ? "text-2xl text-white" : ""}
          ${section.level === 2 ? "text-xl text-white" : ""}
          ${section.level === 3 ? "text-lg text-white" : ""}
          ${section.level >= 4 ? "text-base text-white" : ""}
        `}
        >
          {currentNumbering.join(". ")}. {displayTitle}
        </HeadingTag>
      )}
      <ol className="list-none pl-0">
        {" "}
        {/* Remove default ol styling */}
        {section.items.map((item, index) => (
          <React.Fragment key={index}>
            {"type" in item && item.type === "paragraph" ? (
              <li className="mb-2 inline-flex  space-x-4">
                <span className="inline-block w-4 text-gray-400 mr-4">
                  {currentNumbering.join(".")}.{index + 1}.
                </span>{" "}
                {/* Custom numbering for paragraphs */}
                <ParagraphRenderer
                  content={(item as ParagraphContent).content}
                />
              </li>
            ) : (
              <SectionRenderer
                section={item as Section}
                sectionIndex={index}
                itemIndex={currentNumbering}
              />
            )}
          </React.Fragment>
        ))}
      </ol>
    </li>
  );
};

// --- Main TermsAndConditionsPage Component ---
const TermsAndConditionsPage: React.FC = () => {
  return (
    <div
      role="main"
      className="
      basic-page general-terms is-page
      bg-[#1b1928] text-white
      min-h-screen pt-26 px-4
      font-sans
    "
    >
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-extrabold text-start text-white mb-8">
          {termsData.pageTitle}
        </h1>
        <ol className="list-none pl-0">
          {" "}
          {/* Remove default ol styling */}
          {termsData.sections.map((section, index) => (
            <SectionRenderer
              key={index}
              section={section}
              sectionIndex={index}
            />
          ))}
        </ol>
      </div>
    </div>
  );
};

export default TermsAndConditionsPage;
