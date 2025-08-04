import React from "react";
import { LuChevronRight } from "react-icons/lu";
import { faqData } from "../data/FaqData";
import { useFaqStore } from "../stores/useFaqStore";

// Main FAQ data structure

interface FaqSectionProps {
  section: {
    title: string;
    icon: React.ElementType;
    questions: { q: string; a: string }[];
  };
  isExpanded: boolean;
  onToggle: () => void;
  activeQuestion: string | null;
  onToggleQuestion: (id: string) => void;
}

const FaqSection = ({
  section,
  isExpanded,
  onToggle,
  activeQuestion,
  onToggleQuestion,
}: FaqSectionProps) => {
  const Icon = section.icon;

  return (
    <section
      className={`faq-page__section ${
        isExpanded ? "is-expanded" : ""
      } border-b border-gray-700`}
    >
      <h2
        className="faq-page__section-title flex items-center p-4 cursor-pointer text-white hover:bg-gray-800 transition-colors duration-200"
        onClick={onToggle}
      >
        <Icon className="w-6 h-6 mr-4" />
        <span className="text-xl font-semibold flex-grow">{section.title}</span>
        <LuChevronRight
          className={`w-6 h-6 transform transition-transform duration-300 ${
            isExpanded ? "rotate-90" : ""
          }`}
        />
      </h2>
      <div
        className={`faq-page__section-body overflow-hidden transition-all duration-300 ease-in-out ${
          isExpanded ? "max-h-screen" : "max-h-0"
        }`}
      >
        {section.questions.map((item, index) => (
          <div key={index} className="faq-page__section-item ">
            <h3
              className="faq-page__item-arrow flex items-center p-4 cursor-pointer text-white  transition-colors duration-200"
              onClick={() => onToggleQuestion(`${section.title}-${index}`)}
            >
              <LuChevronRight
                className={`w-4 h-4 mr-2 transform transition-transform duration-300 ${
                  activeQuestion === `${section.title}-${index}`
                    ? "rotate-90"
                    : ""
                }`}
              />
              <span className="flex-grow">{item.q}</span>
            </h3>
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                activeQuestion === `${section.title}-${index}`
                  ? "max-h-screen"
                  : "max-h-0"
              }`}
            >
              <p className="p-4 pl-10 text-white">
                {item.a.split("\n").map((paragraph, pIndex) => (
                  <React.Fragment key={pIndex}>
                    {paragraph.trim()}
                    <br />
                    <br />
                  </React.Fragment>
                ))}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const FaqPage = () => {
  // State to manage the expanded section, defaults to 'Most Popular'
  const expandedSection = useFaqStore((state) => state.expandedSections);
  const setExpandedSection = useFaqStore((state) => state.setExpandedSection);

  // State to manage the active question
  const activeQuestion = useFaqStore((state) => state.activeQuestion);
  const setActiveQuestion = useFaqStore((state) => state.setActiveQuestion);

  const handleSectionToggle = (title: string) => {
    setExpandedSection(expandedSection === title ? null : title);
    setActiveQuestion(null); // Close any open questions when a new section is opened
  };

  const handleQuestionToggle = (id: string) => {
    setActiveQuestion(activeQuestion === id ? null : id);
  };

  return (
    <div className=" text-white min-h-screen p-4 lg:py-20 font-sans">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-start mb-8 sm:mb-12">
          FAQ
        </h1>
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          {faqData.map((section, index) => (
            <FaqSection
              key={index}
              section={section}
              isExpanded={expandedSection === section.title}
              onToggle={() => handleSectionToggle(section.title)}
              activeQuestion={activeQuestion}
              onToggleQuestion={handleQuestionToggle}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default FaqPage;
