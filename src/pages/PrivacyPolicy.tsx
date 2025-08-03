import React from "react";
import { privacyPolicyData } from "../data/PrivacyPolicyData";

const PrivacyPolicyPage: React.FC = () => {
  return (
    <div
      role="main"
      className="
      basic-page privacy-policy
       text-white
      min-h-screen py-20 px-4
      
    "
    >
      <div className="container mx-auto max-w-4xl">
        <h1 className="text-4xl font-extrabold text-start text-white mb-8">
          {privacyPolicyData.pageTitle}
        </h1>

        <ul className="list-none pl-0">
          {privacyPolicyData.sections.map((section, sectionIndex) => (
            <li key={sectionIndex} className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                {section.title}
              </h2>
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex}>
                  {item.type === "paragraph" && (
                    <p className="mb-4 text-white">
                      {item.content?.includes(
                        privacyPolicyData.contactEmail
                      ) ? (
                        <>
                          {item.content
                            .split(privacyPolicyData.contactEmail)
                            .map((part, partIndex) => (
                              <React.Fragment key={partIndex}>
                                {part}
                                {partIndex <
                                  item.content!.split(
                                    privacyPolicyData.contactEmail
                                  ).length -
                                    1 && (
                                  <a
                                    href={`mailto:${privacyPolicyData.contactEmail}`}
                                    className="text-white font-bold hover:underline"
                                    id="support"
                                    rel="nofollow"
                                  >
                                    {privacyPolicyData.contactEmail}
                                  </a>
                                )}
                              </React.Fragment>
                            ))}
                        </>
                      ) : (
                        item.content
                      )}
                    </p>
                  )}
                  {item.type === "list" && item.listItems && (
                    <ol className="list-decimal list-inside mb-4 text-white">
                      {item.listItems.map((listItem, listItemIndex) => (
                        <li key={listItemIndex} className="mb-1">
                          {listItem}
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              ))}
            </li>
          ))}
        </ul>

        <div className="text-start text-sm text-white mt-8">
          <p>Effective from: {privacyPolicyData.effectiveDate}</p>
          <p>Last updated: {privacyPolicyData.lastUpdated}</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;
