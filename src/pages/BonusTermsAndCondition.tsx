import React from "react";
import type { BonusTermItem } from "../types/bonusTermConditionTypes";
import { bonusTermsData } from "../data/BonusTermsConditionData";

const renderItems = (items: BonusTermItem[], listType: "ol" | "ul" = "ol") => {
  const ListTag = listType === "ol" ? "ol" : "ul";

  return (
    <ListTag
      className={`
      ${
        listType === "ol"
          ? "list-decimal list-outside"
          : "list-disc list-inside"
      }
      text-gray-300 ml-5 space-y-2
    `}
    >
      {items.map((item, index) => (
        <li key={index} className="mb-2">
          {item.type === "paragraph" && <p>{item.content}</p>}
          {item.type === "list" && (
            <>
              {item.listItems && (
                <ul className="list-disc list-inside space-y-1">
                  {item.listItems.map((listItem, listIndex) => (
                    <li key={listIndex}>{listItem}</li>
                  ))}
                </ul>
              )}
              {item.subList && renderItems(item.subList, "ol")}
            </>
          )}
        </li>
      ))}
    </ListTag>
  );
};

// --- Main BonusTermsPage Component ---
const BonusTermsPage: React.FC = () => {
  return (
    <div
      role="main"
      className="
      basic-page bonus-terms
     text-white
      min-h-screen py-20 px-4
      font-sans
    "
    >
      <div className="container mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold text-start text-white mb-8">
          {bonusTermsData.pageTitle}
        </h1>

        {bonusTermsData.sections.map((section, sectionIndex) => (
          <div key={sectionIndex} className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              {section.title}
            </h2>
            <ol className="list-decimal list-outside pl-5 text-white space-y-4">
              {section.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  {item.type === "paragraph" && item.content && (
                    <p>{item.content}</p>
                  )}
                  {item.type === "list" && (
                    <>
                      {item.listItems && <p>{item.listItems[0]}</p>}
                      {item.subList && (
                        <ol className="list-decimal list-inside pl-5 mt-2 space-y-1 text-white">
                          {item.subList.map((subItem, subIndex) => (
                            <li key={subIndex}>
                              {subItem.listItems?.map(
                                (subListItem, subListIndex) => (
                                  <p key={subListIndex}>{subListItem}</p>
                                )
                              )}
                            </li>
                          ))}
                        </ol>
                      )}
                    </>
                  )}
                </li>
              ))}
            </ol>
          </div>
        ))}

        <div className="text-start text-sm text-white mt-12">
          <p>Last updated: {bonusTermsData.lastUpdated}</p>
        </div>
      </div>
    </div>
  );
};

export default BonusTermsPage;
