import React, { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/esm/styles/prism";

const Answers = ({ ans, checkHeading }) => {
  const [answer, setAnswer] = useState("");
  const [heading, setHeading] = useState(false);

  const replaceHeadingStarts = (text) => {
    return text.replace(/^###/gm, "##");
  };

  useEffect(() => {
    let fixedAnswer = ans || "";

    // fix: agar ```javascript // same line me aa jaye
    fixedAnswer = fixedAnswer.replace(
      /```javascript\s*\/\//,
      "```javascript\n//"
    );

    // fix: agar sirf ```javascript hai bina newline ke
    if (
      fixedAnswer.startsWith("```javascript") &&
      !fixedAnswer.startsWith("```javascript\n")
    ) {
      fixedAnswer = fixedAnswer.replace("```javascript", "```javascript\n");
    }

    setAnswer(fixedAnswer);

    if (checkHeading) {
      setHeading(true);
      setAnswer(replaceHeadingStarts(fixedAnswer));
    }
  }, [ans, checkHeading]);

  // ✅ custom renderer for code blocks
  const renderers = {
    code({ inline, className, children, ...props }) {
      const language = className ? className.replace("language-", "") : "";

      if (inline) {
        return (
          <code className="bg-gray-800 text-yellow-300 px-1 rounded">
            {children}
          </code>
        );
      }

      return (
        <div className="relative group">
          {/* Copy Button */}
          <button
            onClick={() => navigator.clipboard.writeText(children)}
            className="absolute right-2 top-2 hidden group-hover:block bg-gray-700 text-white text-xs px-2 py-1 rounded"
          >
            Copy
          </button>

          {/* Syntax Highlighter with Prism OneDark */}
          <SyntaxHighlighter
            style={oneDark}
            language={language}
            PreTag="div"
            customStyle={{
              borderRadius: "10px",
              padding: "14px",
              margin: "10px 0",
              fontSize: "14px",
              overflowX: "auto",
            }}
            {...props}
          >
            {String(children).replace(/\n$/, "")}
          </SyntaxHighlighter>
        </div>
      );
    },
  };

  return (
    <div className="answer-container text-white">
      <ReactMarkdown components={renderers}>{answer}</ReactMarkdown>
    </div>
  );
};

export default Answers;
