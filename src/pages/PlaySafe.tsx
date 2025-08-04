import { pageData, supportData, whatToDoData } from "../data/PlaySafeData";

const PlaySafe = () => {
  return (
    <div className=" text-white min-h-screen px-4 pt-24 font-sans">
      <div className="max-w-4xl mx-auto">
        {/* Page Title */}
        <h1 className="text-4xl sm:text-5xl font-bold text-white mb-8 text-start">
          {pageData.title}
        </h1>

        {/* Introduction */}
        <p className="mb-8">{pageData.intro}</p>

        {/* What to do section */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          {whatToDoData.title}
        </h2>
        <p className="mb-4">
          {whatToDoData.paragraph1}
          <a
            href={`mailto:${whatToDoData.email.address}`}
            className="text-white underline"
          >
            {whatToDoData.email.text}
          </a>
          .
        </p>
        <p className="mb-8">{whatToDoData.paragraph2}</p>

        {/* Further support section */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          {supportData.title}
        </h2>
        <ul className="list-disc list-outside pl-6 space-y-2">
          {supportData.links.map((link, index) => (
            <li key={index}>
              <span>{link.name}</span>
              <a
                href={link.url}
                rel="nofollow"
                target="_blank"
                className="text-white underline ml-2"
              >
                {link.url.replace(/(https?:\/\/)/, "")}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default PlaySafe;
